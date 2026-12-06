/* IRIS SDM v2 – application logic: establishment-risk map, spread & crop-impact simulator, comparison, 2027 evaluation tracker (EN/FR). */
(function () {
  "use strict";
  var D = window.IRIS_DATA, I = window.IRIS_I18N, IMG = window.IRIS_IMG || null, M = D.meta, G = D.grid;
  var PAL = { pest: ["#FED976", "#FD8D3C", "#BD0026"], beneficial: ["#C7E9C0", "#74C476", "#006D2C"] };
  var EXCL = ["#C8C8C8", "#9EBCDA", "#D8C3A5"], HOSTPAL = ["#F6E8C3", "#DFC27D", "#BF812D", "#8C510A"];
  var ARR = ["#3F007D", "#5E3C99", "#807DBA", "#9E9AC8", "#C6C4E0"];
  var MAXJUMP = 40, STEPS = ["data", "preds", "bio", "host", "expert", "valid", "spread", "final"], STORE = "iris-v2-eval-2027";
  var qs = new URLSearchParams(location.search);
  var S = {
    lang: qs.get("lang") === "fr" ? "fr" : "en", code: (qs.get("sp") || "").toUpperCase(),
    lay: ["risk", "clim", "host"].indexOf(qs.get("lay")) >= 0 ? qs.get("lay") : "risk",
    per: qs.get("per") === "fut" ? "fut" : "cur", opacity: 0.85, excl: true, novel: true, mode: "map",
    sp: { pt: null, placing: false, basis: null, rate: null, years: 20, res: null, msg: null }
  };
  // shareable spread scenario: ?pt=lat,lng&rate=km_per_yr&yrs=n&basis=risk|hb
  (function () { var p = (qs.get("pt") || "").split(",").map(Number), r = +qs.get("rate"), y = +qs.get("yrs"), b = qs.get("basis");
    if (p.length === 2 && isFinite(p[0]) && isFinite(p[1])) S.sp.pt = { latlng: { lat: p[0], lng: p[1] } };
    if (r >= 1 && r <= 150) S.sp.rate = Math.round(r); if (y >= 1 && y <= 30) S.sp.years = Math.round(y); if (b === "risk" || b === "hb") S.sp.basis = b; })();
  var byCode = {}; D.taxa.forEach(function (t) { byCode[t.code] = t; });
  if (!byCode[S.code]) S.code = "OWBM";
  var T = function (k) { return I[S.lang][k]; };
  var $ = function (id) { return document.getElementById(id); };
  var loc = function () { return S.lang === "fr" ? "fr-CA" : "en-CA"; };
  var nf = function (x, d) { return Number(x).toLocaleString(loc(), { minimumFractionDigits: d, maximumFractionDigits: d }); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var fmt = function (s, o) { return String(s).replace(/\{(\w+)\}/g, function (m, k) { return o[k] !== undefined ? o[k] : m; }); };
  var tname = function (t) { return S.lang === "fr" ? t.fr : t.en; };
  var hostName = function (h) { return S.lang === "fr" ? M.hosts[h].fr : M.hosts[h].en; };
  var thHa = function (km2) { return km2 / 10; };                      // km2 -> thousand ha
  var mAc = function (km2) { return km2 * 100 * 2.4710538 / 1e6; };   // km2 -> million acres
  function haText(km2) { var k = thHa(km2); return k >= 1000 ? nf(k / 1000, 2) + " " + esc(T("mHa")) : nf(k, k < 10 ? 1 : 0) + " " + esc(T("thHa")); }

  /* ---------- grid decoding ---------- */
  var N = G.w * G.h, cache = {};
  function bytes(b64) { var s = atob(b64), a = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); return a; }
  function u8(b64) { return cache[b64] || (cache[b64] = bytes(b64)); }
  function u16(b64) {                                   // little-endian uint16, zero runs stored as (0, length)
    if (cache[b64]) return cache[b64];
    var b = bytes(b64), n = b.length / 2, out = new Uint16Array(N), j = 0;
    for (var i = 0; i < n; i++) { var v = b[2 * i] | (b[2 * i + 1] << 8); if (v === 0) { j += b[2 * i + 2] | (b[2 * i + 3] << 8); i++; } else out[j++] = v; }
    if (j !== N) throw new Error("grid length mismatch " + j + " vs " + N);
    return (cache[b64] = out);
  }
  function impArr(t, basis, per) { return basis === "hb" ? u16(M.hb[t.v2.hb][per === "fut" ? "f" : "c"]) : u16(per === "fut" ? t.v2["if"] : t.v2.ic); }
  var rowLat = function (r) { return G.ymax - (r + 0.5) * G.res; };
  var kmx = function (r) { return 111.320 * Math.cos(rowLat(r) * Math.PI / 180) * G.res; }, KMY = 110.574 * G.res;
  function cellOf(latlng) { var c = Math.floor((latlng.lng - G.xmin) / G.res), r = Math.floor((G.ymax - latlng.lat) / G.res); return (c < 0 || r < 0 || c >= G.w || r >= G.h) ? -1 : r * G.w + c; }
  function clsIndex(v, t) { if (v < t.brks[0]) return 0; if (v < t.brks[1]) return 1; if (v < t.brks[2]) return 2; return 3; }

  /* ---------- map ---------- */
  var HOME = [52.3, -106.5];
  var map = L.map("map", { zoomControl: true, minZoom: 4, maxZoom: 9, maxBounds: [[35, -145], [68, -70]] }).setView(HOME, 5);
  var userMoved = false;
  map.on("dragstart zoomstart", function () { userMoved = true; });
  if (window.ResizeObserver) new ResizeObserver(function () { map.invalidateSize({ pan: true }); }).observe($("map"));
  window.addEventListener("load", function () { map.invalidateSize(false); if (!userMoved) map.setView(HOME, 5, { animate: false }); });
  L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}", {
    attribution: "Esri, HERE, Garmin, &copy; OpenStreetMap contributors, and the GIS user community", maxZoom: 16 }).addTo(map);
  map.createPane("labels"); map.getPane("labels").style.zIndex = 650; map.getPane("labels").style.pointerEvents = "none";
  L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}", { pane: "labels", maxZoom: 16 }).addTo(map);
  var B = M.bounds, layers = [], arrLayer = null, ptMarker = null, popup = L.popup({ maxWidth: 320 });
  function src(key) { return IMG ? IMG[key] : "data/overlays/" + key + ".png"; }
  function addOv(key, op) { layers.push(L.imageOverlay(src(key), B, { opacity: op, className: "ovl", interactive: false }).addTo(map)); }
  function drawLayers() {
    layers.forEach(function (l) { map.removeLayer(l); }); layers = [];
    var t = byCode[S.code], lay = curLay();
    if (lay === "risk") { addOv("risk_" + t.code + "_" + S.per, S.opacity); if (S.excl || S.mode === "spread") addOv("excl_" + t.code + "_" + S.per, S.mode === "spread" ? 0.6 : 1); }
    else if (lay === "clim") { addOv("clim_" + t.code + "_" + S.per, S.opacity); if (S.novel) addOv("clim_" + t.code + "_novel_" + S.per, 0.9); }
    else addOv("host_" + t.v2.host, S.opacity);
    if (arrLayer) arrLayer.bringToFront();
    legend.update(); map.closePopup();
  }
  var legend = L.control({ position: "bottomright" });
  legend.onAdd = function () { this._div = L.DomUtil.create("div", "legend"); return this._div; };
  function curLay() { return S.mode === "spread" ? (spBasis() === "hb" ? "host" : "risk") : S.lay; }
  legend.update = function () {
    var lay = curLay(); var t = byCode[S.code], h = "", i;
    if (S.mode === "spread" && S.sp.res) {
      h += "<b>" + esc(T("spLegend")) + "</b><div class=\"arrleg\">";
      S.sp.res.bins.forEach(function (b, k) { h += '<div><i style="background:' + ARR[k] + '"></i>' + esc(b) + "</div>"; });
      h += "</div>";
    }
    if (lay === "risk") {
      h += "<b>" + esc(T("legRisk")) + "</b>";
      for (i = 3; i >= 1; i--) h += '<div><i style="background:' + PAL[t.group][i - 1] + '"></i>' + esc(T("riskCls")[i]) + "</div>";
      if (S.excl || S.mode === "spread") for (i = 0; i < 3; i++) { if (i === 1 && !t.v2.ddReq) continue; if (i === 2 && !t.v2.prey) continue; h += '<div><i style="background:' + EXCL[i] + ';opacity:.75"></i>' + esc(T("exclCls")[i]) + "</div>"; }
    } else if (lay === "clim") {
      h += "<b>" + esc(T("legClim")) + "</b>";
      for (i = 3; i >= 1; i--) h += '<div><i style="background:' + PAL[t.group][i - 1] + '"></i>' + esc(T("climCls")[i]) + "</div>";
      if (S.novel) h += '<div><i class="hatch"></i>' + esc(T("legNovel")) + "</div>";
    } else {
      h += "<b>" + esc(T("legHost")) + "</b><div class=\"sub\" style=\"margin:0 0 2px\">" + esc(hostName(t.v2.host)) + "</div>";
      for (i = 3; i >= 0; i--) h += '<div><i style="background:' + HOSTPAL[i] + '"></i>' + esc(T("hostCls")[i]) + "</div>";
    }
    if (lay !== "host") h += '<div class="sub">' + esc(T("legSub")[S.per]) + "</div>";
    if (lay !== "clim") h += '<div class="sub">' + esc(T("legCanada")) + "</div>";
    this._div.innerHTML = h;
  };
  legend.addTo(map);

  map.on("click", function (e) {
    if (S.mode === "spread" && S.sp.placing) { placePoint(e.latlng); return; }
    var t = byCode[S.code], k = cellOf(e.latlng); if (k < 0) return;
    var h = "<b>" + esc(tname(t)) + "</b><br><span style=\"color:#555\">" + esc(T("popTitle")) + "</span><br>";
    var gc = u8(S.per === "fut" ? t.gf : t.gc)[k];
    if (gc === 255) { popup.setLatLng(e.latlng).setContent(h + esc(T("popNone"))).openOn(map); return; }
    h += esc(T("popClim")) + ": <b>" + nf(gc / 100, 2) + "</b> (" + esc(T("climCls")[clsIndex(gc / 100, t)]) + ")<br>";
    var rc = u8(S.per === "fut" ? t.v2.rf : t.v2.rc)[k];
    if (rc === 255) h += '<span style="color:#555">' + esc(T("popOutside")) + "</span>";
    else {
      var lab = rc === 0 ? T("popNoRisk") : rc <= 3 ? T("riskCls")[rc] : T("exclCls")[rc - 4];
      h += esc(T("popRisk")) + ": <b>" + esc(lab) + "</b><br>";
      var hk = u16(M.hosts[t.v2.host].g)[k] / 10, area = kmx(Math.floor(k / G.w)) * KMY;
      h += esc(T("popHost")) + " (" + esc(hostName(t.v2.host)) + "): <b>" + nf(hk, hk < 10 ? 1 : 0) + " km²</b> (" + nf(100 * hk / area, 1) + " %)<br>";
      if (t.v2.ddReq) { var dd = M.dd[t.v2.ddtag], v = u16(S.per === "fut" ? dd.f : dd.c)[k];
        h += esc(fmt(T("popDD"), { b: nf(dd.base, dd.base % 1 ? 1 : 0) })) + ": <b>" + nf(v, 0) + "</b> (" + esc(fmt(T("popNeeds"), { r: nf(t.v2.ddReq, t.v2.ddReq % 1 ? 1 : 0) })) + ")"; }
    }
    popup.setLatLng(e.latlng).setContent(h).openOn(map);
  });

  /* ---------- controls ---------- */
  function fillSelect() {
    var sel = $("taxonSel"); sel.innerHTML = "";
    [["pest", T("pests")], ["beneficial", T("bens")]].forEach(function (g) {
      var og = document.createElement("optgroup"); og.label = g[1];
      D.taxa.filter(function (t) { return t.group === g[0]; }).sort(function (a, b) { return tname(a).localeCompare(tname(b), S.lang); })
        .forEach(function (t) { var o = document.createElement("option"); o.value = t.code; o.textContent = tname(t); og.appendChild(o); });
      sel.appendChild(og);
    });
    sel.value = S.code;
  }
  function setTaxon(code) { S.code = code; $("taxonSel").value = code; S.sp.basis = null; S.sp.rate = null; syncURL(); drawLayers(); renderCard(); runSpread(); renderSpread(); }
  $("taxonSel").addEventListener("change", function (e) { setTaxon(e.target.value); });
  function segs(id, attr, key, after) {
    Array.prototype.forEach.call(document.querySelectorAll("#" + id + " button"), function (b) {
      b.addEventListener("click", function () { S[key] = b.getAttribute(attr); syncSegs(); syncURL(); after(); }); });
  }
  segs("laySeg", "data-lay", "lay", function () { drawLayers(); syncChecks(); });
  segs("perSeg", "data-per", "per", function () { drawLayers(); renderCard(); runSpread(); renderSpread(); });
  function syncSegs() {
    Array.prototype.forEach.call(document.querySelectorAll("#laySeg button"), function (b) { b.setAttribute("aria-checked", b.getAttribute("data-lay") === S.lay); });
    Array.prototype.forEach.call(document.querySelectorAll("#perSeg button"), function (b) { b.setAttribute("aria-checked", b.getAttribute("data-per") === S.per); });
  }
  function syncChecks() { $("exclWrap").hidden = S.lay !== "risk"; $("novelWrap").hidden = S.lay !== "clim"; }
  $("opacity").addEventListener("input", function (e) { S.opacity = e.target.value / 100; if (layers[0]) layers[0].setOpacity(S.opacity); });
  $("exclChk").addEventListener("change", function (e) { S.excl = e.target.checked; drawLayers(); });
  $("novelChk").addEventListener("change", function (e) { S.novel = e.target.checked; drawLayers(); });
  function syncURL() {
    var p = new URLSearchParams(location.search); p.set("sp", S.code); p.set("lay", S.lay); p.set("per", S.per);
    if (S.lang === "fr") p.set("lang", "fr"); else p.delete("lang");
    ["pt", "rate", "yrs", "basis"].forEach(function (k) { p.delete(k); });
    if (S.sp.pt) { p.set("pt", S.sp.pt.latlng.lat.toFixed(3) + "," + S.sp.pt.latlng.lng.toFixed(3)); if (S.sp.rate) p.set("rate", S.sp.rate); if (S.sp.years !== 20) p.set("yrs", S.sp.years); if (S.sp.basis) p.set("basis", S.sp.basis); }
    history.replaceState(null, "", "?" + p.toString() + location.hash);
  }

  /* ---------- insect card ---------- */
  function ddText(t) {
    if (!t.v2.ddReq) return T("ddNone");
    var dd = M.dd[t.v2.ddtag], r = M.refs[t.v2.ddSrc];
    var s = fmt(T("ddFmt"), { req: nf(t.v2.ddReq, t.v2.ddReq % 1 ? 1 : 0), base: nf(dd.base, dd.base % 1 ? 1 : 0), upper: dd.upper ? fmt(T("ddUpper"), { u: nf(dd.upper, dd.upper % 1 ? 1 : 0) }) : "", what: t.v2.ddWhat });
    return esc(s) + (r ? ' · <a href="' + esc(r.url) + '" target="_blank" rel="noopener" title="' + esc(r.txt) + '">' + esc(shortRef(r)) + "</a>" : "");
  }
  function shortRef(r) { return r.short; }
  function spreadText(t) {
    if (t.v2.migrant || t.group === "beneficial") return esc(T("spreadNA"));
    if (t.v2.spread) { var r = M.refs[t.v2.spreadSrc]; return esc(fmt(T("spreadPub"), { r: t.v2.spread })) + (r ? ' · <a href="' + esc(r.url) + '" target="_blank" rel="noopener" title="' + esc(r.txt) + '">' + esc(shortRef(r)) + "</a>" : ""); }
    return esc(fmt(T("spreadPh"), { r: M.spreadPlaceholder }));
  }
  function renderCard() {
    var t = byCode[S.code], v = t.v2, L2 = I[S.lang], h = "", fut = S.per === "fut";
    h += "<h2>" + esc(tname(t)) + "</h2><p class=\"sci\">" + esc(t.sci) + "</p>";
    h += '<div class="badges"><span class="badge ' + (t.group === "pest" ? "b-pest" : "b-ben") + '">' + esc(t.group === "pest" ? L2.pest : L2.ben) + "</span>";
    if (v.migrant) h += '<span class="badge b-mig">' + esc(L2.migrant) + "</span>";
    h += '<span class="badge b-' + t.conf + '">' + esc(L2.conf[t.conf]) + "</span></div>";
    h += '<div class="kpis"><div class="kpi"><div class="v">' + nf(fut ? v.pctAgzF : v.pctAgz, 0) + ' %</div><div class="l">' + esc(fut ? L2.kRiskF : L2.kRisk) + '</div><div class="s">' + esc(fmt(L2.kClim, { p: nf(fut ? t.pctFut : t.pctCur, 0) })) + "</div></div>";
    var hk = fut ? v.hostRiskF : v.hostRisk;
    h += '<div class="kpi"><div class="v">' + nf(thHa(hk) / 1000, 2) + " " + esc(L2.mHa) + '</div><div class="l">' + esc(fut ? L2.kHostF : L2.kHost) + '</div><div class="s">' + nf(mAc(hk), 2) + " " + esc(L2.mAc) + " · " + nf(100 * hk / Math.max(1, v.hostKm2), 0) + " %</div></div></div>";
    if (v.migrant) h += '<div class="note sp">' + esc(L2.migrantNote) + "</div>";
    if (L2.caveat[t.code]) h += '<div class="note warn">' + esc(L2.caveat[t.code]) + "</div>";
    h += "<h3>" + esc(L2.hWhat) + "</h3><p class=\"small\" style=\"margin:2px 0\">" + esc(fmt(L2.climVsRisk, { a: nf(v.climKm2, 0), b: nf(v.riskKm2, 0) })) + " " +
      esc(fmt(L2.removed, { nohost: nf(v.noHostKm2, 0), cool: nf(v.coolKm2, 0), prey: v.prey ? fmt(L2.removedPrey, { p: nf(v.noPreyKm2, 0) }) : "" })) + "</p>";
    h += "<h3>" + esc(L2.hBio) + "</h3><table class=\"m\">";
    h += "<tr><td>" + esc(L2.hostRow) + "</td><td>" + esc(hostName(v.host)) + "</td></tr>";
    h += "<tr><td>" + esc(L2.ddRow) + "</td><td>" + ddText(t) + "</td></tr>";
    if (v.prey) h += "<tr><td>" + esc(L2.preyRow) + "</td><td>" + esc(L2.preyTxt) + "</td></tr>";
    h += "<tr><td>" + esc(L2.spreadRow) + "</td><td>" + spreadText(t) + "</td></tr></table>";
    h += "<h3>" + esc(L2.hValid) + "</h3><table class=\"m\">";
    h += "<tr><td>" + esc(L2.aucRow) + '</td><td class="n">' + nf(t.auc, 2) + "</td></tr><tr><td>" + esc(L2.cbiRow) + '</td><td class="n">' + nf(t.cbi, 2) + "</td></tr>";
    h += "<tr><td>" + esc(L2.recRow) + '</td><td class="n">' + nf(t.n, 0) + " (" + nf(t.nNA, 0) + ")</td></tr></table>";
    h += '<div class="note">' + esc(L2.general) + "</div>";
    $("card").innerHTML = h;
  }

  /* ---------- spread & crop impact ---------- */
  function spBasis() { var t = byCode[S.code]; if (S.sp.basis) return S.sp.basis; return autoBasis(t); }
  function autoBasis(t) { return (t.group === "pest" && !t.v2.migrant && t.v2.hostRisk < 0.2 * t.v2.hostKm2) ? "hb" : "risk"; }
  function spRate() { var t = byCode[S.code]; return S.sp.rate || t.v2.spread || M.spreadPlaceholder; }
  var OFFS = []; for (var dr = -2; dr <= 2; dr++) for (var dc = -2; dc <= 2; dc++) if (dr || dc) OFFS.push([dr, dc]);
  function dijkstra(est, start) {
    var dist = new Float64Array(N).fill(Infinity), heap = [], hk = [];
    function push(d, k) { heap.push(d); hk.push(k); var i = heap.length - 1; while (i > 0) { var p = (i - 1) >> 1; if (heap[p] <= heap[i]) break; swap(i, p); i = p; } }
    function swap(a, b) { var x = heap[a]; heap[a] = heap[b]; heap[b] = x; x = hk[a]; hk[a] = hk[b]; hk[b] = x; }
    function pop() { var d = heap[0], k = hk[0], ld = heap.pop(), lk = hk.pop(); if (heap.length) { heap[0] = ld; hk[0] = lk; var i = 0; for (;;) { var l = 2 * i + 1, r = l + 1, m = i; if (l < heap.length && heap[l] < heap[m]) m = l; if (r < heap.length && heap[r] < heap[m]) m = r; if (m === i) break; swap(i, m); i = m; } } return [d, k]; }
    dist[start] = 0; push(0, start);
    while (heap.length) {
      var x = pop(), d = x[0], k = x[1]; if (d > dist[k]) continue;
      var r = Math.floor(k / G.w), c = k % G.w, kx = kmx(r);
      for (var o = 0; o < OFFS.length; o++) {
        var r2 = r + OFFS[o][0], c2 = c + OFFS[o][1]; if (r2 < 0 || c2 < 0 || r2 >= G.h || c2 >= G.w) continue;
        var k2 = r2 * G.w + c2; if (!est[k2]) continue;
        var kxm = (kx + kmx(r2)) / 2, step = Math.sqrt(Math.pow(OFFS[o][1] * kxm, 2) + Math.pow(OFFS[o][0] * KMY, 2));
        if (step > MAXJUMP) continue;
        var nd = d + step; if (nd < dist[k2]) { dist[k2] = nd; push(nd, k2); }
      }
    }
    return dist;
  }
  function nearestEst(est, k) {
    if (est[k]) return { k: k, d: 0 };
    var r = Math.floor(k / G.w), c = k % G.w, best = null;
    for (var a = -3; a <= 3; a++) for (var b = -3; b <= 3; b++) {
      var r2 = r + a, c2 = c + b; if (r2 < 0 || c2 < 0 || r2 >= G.h || c2 >= G.w) continue;
      var k2 = r2 * G.w + c2; if (!est[k2]) continue;
      var d = Math.sqrt(Math.pow(b * (kmx(r) + kmx(r2)) / 2, 2) + Math.pow(a * KMY, 2));
      if (d <= MAXJUMP && (!best || d < best.d)) best = { k: k2, d: d };
    }
    return best;
  }
  function placePoint(latlng) {
    var k = cellOf(latlng); if (k < 0) return;
    S.sp.pt = { latlng: { lat: latlng.lat, lng: latlng.lng } }; S.sp.placing = false; syncURL(); runSpread(); renderSpread(); syncPlacing();
  }
  function runSpread() {
    S.sp.res = null; S.sp.msg = null;
    if (arrLayer) { map.removeLayer(arrLayer); arrLayer = null; }
    if (ptMarker) { map.removeLayer(ptMarker); ptMarker = null; }
    var t = byCode[S.code];
    if (S.mode !== "spread" || !S.sp.pt || t.group !== "pest" || t.v2.migrant) { legend.update(); return; }
    var imp = impArr(t, spBasis(), S.per), est = new Uint8Array(N);
    for (var i = 0; i < N; i++) est[i] = imp[i] > 0 ? 1 : 0;
    var k0 = cellOf(S.sp.pt.latlng); if (k0 < 0) { S.sp.msg = T("spNotEst"); legend.update(); return; }
    var near = nearestEst(est, k0);
    if (!near) { S.sp.msg = T("spNotEst"); legend.update(); return; }
    if (near.d > 0) S.sp.msg = fmt(T("spSnapped"), { d: nf(near.d, 0) });
    var k = near.k, lat = rowLat(Math.floor(k / G.w)), lng = G.xmin + (k % G.w + 0.5) * G.res;
    ptMarker = L.circleMarker([lat, lng], { radius: 7, color: "#fff", weight: 2, fillColor: "#111", fillOpacity: 1 }).addTo(map);
    var dist = dijkstra(est, k), rate = spRate(), Y = S.sp.years;
    var area = new Float64Array(Y + 1), crop = new Float64Array(Y + 1), yr = new Int16Array(N).fill(-1);
    for (var j = 0; j < N; j++) {
      if (!isFinite(dist[j])) continue;
      var y = Math.ceil(dist[j] / rate - 1e-9); if (y > Y) continue;
      yr[j] = y; area[y] += kmx(Math.floor(j / G.w)) * KMY; crop[y] += imp[j] / 10;
    }
    for (var q = 1; q <= Y; q++) { area[q] += area[q - 1]; crop[q] += crop[q - 1]; }
    var stepY = Math.ceil(Y / Math.min(5, Y)), edges = [], bins = [];   // up to 5 equal-width arrival-year classes
    for (var e = stepY; e < Y + stepY; e += stepY) edges.push(Math.min(e, Y));
    edges.forEach(function (e, i) { var lo = i ? edges[i - 1] + 1 : 0; bins.push(lo === e ? String(e) : lo + "–" + e); });
    S.sp.res = { area: area, crop: crop, yr: yr, edges: edges, bins: bins, total: M.hosts[t.v2.host].total_km2 };
    drawArrival(yr, edges); legend.update();
  }
  function drawArrival(yr, edges) {
    var R = 6378137, my = function (lat) { return R * Math.log(Math.tan(Math.PI / 4 + lat * Math.PI / 360)); };
    var top = my(B[1][0]), bot = my(B[0][0]), CW = G.w * 2, CH = Math.round(CW * (top - bot) / (R * (B[1][1] - B[0][1]) * Math.PI / 180));
    var cv = document.createElement("canvas"); cv.width = CW; cv.height = CH;
    var ctx = cv.getContext("2d"), im = ctx.createImageData(CW, CH), rgb = ARR.map(function (h) { return [parseInt(h.substr(1, 2), 16), parseInt(h.substr(3, 2), 16), parseInt(h.substr(5, 2), 16)]; });
    for (var py = 0; py < CH; py++) {
      var yv = top - (py + 0.5) * (top - bot) / CH, lat = (2 * Math.atan(Math.exp(yv / R)) - Math.PI / 2) * 180 / Math.PI;
      var r = Math.floor((G.ymax - lat) / G.res); if (r < 0 || r >= G.h) continue;
      for (var px = 0; px < CW; px++) {
        var y = yr[r * G.w + (px >> 1)]; if (y < 0) continue;
        var bi = 0; while (bi < edges.length - 1 && y > edges[bi]) bi++;
        var o = 4 * (py * CW + px); im.data[o] = rgb[bi][0]; im.data[o + 1] = rgb[bi][1]; im.data[o + 2] = rgb[bi][2]; im.data[o + 3] = 225;
      }
    }
    ctx.putImageData(im, 0, 0);
    arrLayer = L.imageOverlay(cv.toDataURL(), B, { className: "arr", interactive: false }).addTo(map);
  }
  function renderSpread() {
    var t = byCode[S.code], L2 = I[S.lang], h = "";
    if (t.group !== "pest") { $("spBody").innerHTML = '<div class="note">' + esc(L2.spBen) + "</div>"; return; }
    if (t.v2.migrant) {
      var tot = 0, a = impArr(t, "risk", S.per); for (var i = 0; i < N; i++) tot += a[i] / 10;
      $("spBody").innerHTML = '<div class="note sp">' + esc(fmt(L2.spMigrant, { name: tname(t), a: nf(thHa(tot) / 1000, 2) + " " + L2.mHa + " (" + nf(mAc(tot), 2) + " " + L2.mAc + ")", p: nf(100 * tot / M.hosts[t.v2.host].total_km2, 0) })) + "</div>";
      return;
    }
    var basis = spBasis(), rate = spRate();
    h += '<div class="btnrow"><button type="button" class="pri" id="spPlace" aria-pressed="' + S.sp.placing + '">' + esc(L2.spPlace) + '</button><button type="button" class="sec" id="spClear">' + esc(L2.spClear) + "</button></div>";
    h += '<div class="lbl">' + esc(L2.spBasis) + "</div>";
    [["risk", L2.spBasisRisk], ["hb", L2.spBasisHost]].forEach(function (o) {
      h += '<label class="radio"><input type="radio" name="spb" value="' + o[0] + '"' + (basis === o[0] ? " checked" : "") + "> <span>" + esc(o[1]) + "</span></label>"; });
    if (autoBasis(t) === "hb") h += '<div class="note warn">' + esc(L2.spBasisAuto) + "</div>";
    h += '<label class="lbl" for="spRate">' + esc(L2.spRate) + '</label><div class="slider"><input type="range" id="spRate" min="1" max="150" step="1" value="' + rate + '"><output id="spRateO">' + rate + "</output></div>";
    var rr = t.v2.spread && M.refs[t.v2.spreadSrc];
    h += '<p class="small" style="margin:2px 0">' + (rr ? esc(fmt(L2.spRatePub, { src: shortRef(rr) })) : esc(fmt(L2.spRatePh, { r: M.spreadPlaceholder }))) + "</p>";
    h += '<label class="lbl" for="spYears">' + esc(L2.spYears) + '</label><div class="slider"><input type="range" id="spYears" min="1" max="30" step="1" value="' + S.sp.years + '"><output id="spYearsO">' + S.sp.years + "</output></div>";
    h += '<p class="small" style="margin:2px 0">' + esc(L2.spPeriod) + "</p>";
    if (S.sp.msg) h += '<div class="note warn">' + esc(S.sp.msg) + "</div>";
    var R = S.sp.res;
    if (!R) h += '<div class="note">' + esc(L2.spNoPoint) + "</div>";
    else {
      var Y = S.sp.years, c = R.crop[Y], a = R.area[Y];
      h += "<h3>" + esc(fmt(L2.spAfter, { y: Y })) + "</h3><div class=\"spk\">";
      h += '<div class="kpi"><div class="v">' + nf(a, 0) + ' km²</div><div class="l">' + esc(L2.spReached) + "</div></div>";
      h += '<div class="kpi"><div class="v">' + haText(c) + '</div><div class="l">' + esc(L2.spCrop) + " (" + esc(hostName(t.v2.host)) + ')</div><div class="s">' + nf(mAc(c), 2) + " " + esc(L2.mAc) + " · " + nf(100 * c / R.total, 1) + " % " + esc(L2.spShare) + "</div></div></div>";
      h += "<h3>" + esc(L2.spChartTitle) + '</h3><div id="spChart"></div>';
      h += '<details class="tablev"><summary>' + esc(L2.spTable) + "</summary><table><thead><tr><th>" + [L2.spThYear, L2.spThArea, L2.spThCrop, L2.spThPct].map(esc).join("</th><th>") + "</th></tr></thead><tbody>";
      for (var y = 0; y <= Y; y++) h += '<tr><td class="n">' + y + '</td><td class="n">' + nf(R.area[y], 0) + '</td><td class="n">' + nf(thHa(R.crop[y]), 1) + '</td><td class="n">' + nf(100 * R.crop[y] / R.total, 1) + "</td></tr>";
      h += "</tbody></table></details>";
    }
    h += '<p class="small">' + esc(L2.spAssump) + "</p>";
    $("spBody").innerHTML = h;
    if (R) drawChart(R);
    $("spPlace").addEventListener("click", function () { S.sp.placing = !S.sp.placing; this.setAttribute("aria-pressed", S.sp.placing); syncPlacing(); });
    $("spClear").addEventListener("click", function () { S.sp.pt = null; S.sp.placing = false; syncURL(); runSpread(); renderSpread(); syncPlacing(); });
    Array.prototype.forEach.call(document.querySelectorAll("input[name=spb]"), function (r) { r.addEventListener("change", function () { S.sp.basis = r.value; syncURL(); drawLayers(); runSpread(); renderSpread(); }); });
    var rs = $("spRate"); rs.addEventListener("input", function () { $("spRateO").textContent = rs.value; });
    rs.addEventListener("change", function () { S.sp.rate = +rs.value; syncURL(); runSpread(); renderSpread(); });
    var ys = $("spYears"); ys.addEventListener("input", function () { $("spYearsO").textContent = ys.value; });
    ys.addEventListener("change", function () { S.sp.years = +ys.value; syncURL(); runSpread(); renderSpread(); });
  }
  function niceMax(v) { if (v <= 0) return 1; var p = Math.pow(10, Math.floor(Math.log10(v))), m = v / p; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 5 ? 5 : 10) * p; }
  function drawChart(R) {
    var L2 = I[S.lang], Y = S.sp.years, W = 360, H = 210, l = 46, r = 12, tp = 12, bt = 40;
    var vals = Array.prototype.map.call(R.crop, function (c) { return thHa(c); }).slice(0, Y + 1), ym = niceMax(Math.max.apply(null, vals));
    var X = function (y) { return l + (W - l - r) * y / Y; }, Yp = function (v) { return tp + (H - tp - bt) * (1 - v / ym); };
    var s = '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(L2.spChartTitle) + '">';
    for (var g = 0; g <= 4; g++) { var gv = ym * g / 4; s += '<line x1="' + l + '" x2="' + (W - r) + '" y1="' + Yp(gv) + '" y2="' + Yp(gv) + '" stroke="#e8ece8"/><text x="' + (l - 5) + '" y="' + (Yp(gv) + 4) + '" font-size="10.5" fill="#6b766d" text-anchor="end">' + nf(gv, gv < 10 && gv % 1 ? 1 : 0) + "</text>"; }
    var xt = Y <= 10 ? 1 : Y <= 20 ? 5 : 5;
    for (var x = 0; x <= Y; x += xt) s += '<text x="' + X(x) + '" y="' + (H - bt + 14) + '" font-size="10.5" fill="#6b766d" text-anchor="middle">' + x + "</text>";
    s += '<text x="' + ((l + W - r) / 2) + '" y="' + (H - 6) + '" font-size="11" fill="#4a574c" text-anchor="middle">' + esc(L2.spChartX) + "</text>";
    s += '<text transform="translate(11 ' + ((tp + H - bt) / 2) + ') rotate(-90)" font-size="11" fill="#4a574c" text-anchor="middle">' + esc(L2.spChartY) + "</text>";
    var d = vals.map(function (v, i) { return (i ? "L" : "M") + X(i).toFixed(1) + " " + Yp(v).toFixed(1); }).join(" ");
    s += '<path d="' + d + '" fill="none" stroke="#54278F" stroke-width="2" stroke-linejoin="round"/>';
    s += '<line id="spX" x1="0" x2="0" y1="' + tp + '" y2="' + (H - bt) + '" stroke="#999" stroke-dasharray="3 3" visibility="hidden"/><circle id="spDot" r="4.5" fill="#54278F" stroke="#fff" stroke-width="2" visibility="hidden"/>';
    s += '<rect id="spHit" x="' + l + '" y="' + tp + '" width="' + (W - l - r) + '" height="' + (H - tp - bt) + '" fill="transparent"/></svg>';
    $("spChart").innerHTML = s;
    var svg = $("spChart").querySelector("svg"), hit = $("spHit");
    hit.addEventListener("mousemove", function (e) {
      var pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; var p = pt.matrixTransform(svg.getScreenCTM().inverse());
      var y = Math.max(0, Math.min(Y, Math.round((p.x - l) / (W - l - r) * Y)));
      $("spX").setAttribute("x1", X(y)); $("spX").setAttribute("x2", X(y)); $("spX").setAttribute("visibility", "visible");
      $("spDot").setAttribute("cx", X(y)); $("spDot").setAttribute("cy", Yp(vals[y])); $("spDot").setAttribute("visibility", "visible");
      showTip(e, "<b>" + esc(L2.spThYear) + " " + y + "</b><br>" + esc(L2.spCrop) + ": " + nf(vals[y], 1) + " " + esc(L2.thHa) + "<br>" + esc(L2.spReached) + ": " + nf(R.area[y], 0) + " km²");
    });
    hit.addEventListener("mouseleave", function () { tip.hidden = true; $("spX").setAttribute("visibility", "hidden"); $("spDot").setAttribute("visibility", "hidden"); });
  }
  function syncPlacing() {
    var mh = $("maphint"); mh.classList.toggle("placing", S.mode === "spread" && S.sp.placing);
    mh.textContent = S.mode === "spread" && S.sp.placing ? T("spPlacing") : T("clickHint");
    $("map").style.cursor = S.mode === "spread" && S.sp.placing ? "crosshair" : "";
  }

  /* ---------- comparison ---------- */
  var tip = $("tip");
  function showTip(e, html) { tip.innerHTML = html; tip.hidden = false; var x = e.clientX + 14, y = e.clientY + 12; if (x + 290 > innerWidth) x = e.clientX - 290; tip.style.left = x + "px"; tip.style.top = y + "px"; }
  function renderCompare() {
    var L2 = I[S.lang], rows = [];
    ["pest", "beneficial"].forEach(function (g) {
      rows.push({ hdr: g === "pest" ? L2.pests : L2.bens });
      D.taxa.filter(function (t) { return t.group === g; }).sort(function (a, b) { return b.v2.pctAgz - a.v2.pctAgz; }).forEach(function (t) { rows.push(t); });
    });
    var W = 900, lw = 250, rw = 20, rh = 26, top = 30, H = top + rows.length * rh + 46, x0 = lw, x1 = W - rw;
    var X = function (v) { return x0 + (x1 - x0) * v / 100; };
    var s = '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(L2.cmpTitle) + '">';
    for (var v = 0; v <= 100; v += 20) s += '<line x1="' + X(v) + '" x2="' + X(v) + '" y1="' + (top - 8) + '" y2="' + (H - 40) + '" stroke="#e3e8e3"/><text x="' + X(v) + '" y="' + (H - 24) + '" font-size="12" fill="#6b766d" text-anchor="middle">' + v + "</text>";
    s += '<text x="' + ((x0 + x1) / 2) + '" y="' + (H - 4) + '" font-size="12" fill="#4a574c" text-anchor="middle">' + esc(L2.cmpAxis) + "</text>";
    rows.forEach(function (r, i) {
      var y = top + i * rh + rh / 2;
      if (r.hdr) { s += '<text x="0" y="' + (y + 5) + '" font-size="13" font-weight="700" fill="#1d2a1f">' + esc(r.hdr) + "</text>"; return; }
      var col = r.group === "pest" ? "#BD0026" : "#006D2C";
      s += '<g class="rowg" data-code="' + r.code + '" tabindex="0" role="button" aria-label="' + esc(tname(r)) + ": " + nf(r.pctCur, 1) + " % → " + nf(r.v2.pctAgz, 1) + ' %">';
      s += '<rect class="hit" x="0" y="' + (y - rh / 2) + '" width="' + W + '" height="' + rh + '" fill="transparent"/>';
      s += '<text x="10" y="' + (y + 4) + '" font-size="12.5" fill="#1d2a1f">' + esc(tname(r)) + (r.conf === "Low" ? " *" : "") + "</text>";
      s += '<line x1="' + X(r.pctCur) + '" x2="' + X(r.v2.pctAgz) + '" y1="' + y + '" y2="' + y + '" stroke="#9aa59b" stroke-width="2"/>';
      s += '<circle cx="' + X(r.pctCur) + '" cy="' + y + '" r="5" fill="#8C8C8C" stroke="#fff" stroke-width="2"/>';
      s += '<circle cx="' + X(r.v2.pctAgz) + '" cy="' + y + '" r="5" fill="' + col + '" stroke="#fff" stroke-width="2"/></g>';
    });
    $("cmpChart").innerHTML = s + "</svg>";
    $("cmpLegend").innerHTML = '<span><i class="dot" style="background:#8C8C8C"></i>' + esc(L2.cmpClim) + '</span><span><i class="dot" style="background:#BD0026"></i><i class="dot" style="background:#006D2C"></i>' + esc(L2.cmpRisk) + "</span><span>* " + esc(L2.conf.Low) + "</span>";
    Array.prototype.forEach.call(document.querySelectorAll("#cmpChart .rowg"), function (g) {
      var t = byCode[g.getAttribute("data-code")];
      var html = "<b>" + esc(tname(t)) + "</b><br>" + esc(L2.cmpClim) + ": " + nf(t.pctCur, 1) + " %<br>" + esc(L2.cmpRisk) + ": " + nf(t.v2.pctAgz, 1) + " %<br>" + esc(L2.thHost) + ": " + nf(thHa(t.v2.hostRisk), 0);
      g.addEventListener("mousemove", function (e) { showTip(e, html); });
      g.addEventListener("mouseleave", function () { tip.hidden = true; });
      var go = function () { tip.hidden = true; S.lay = "risk"; syncSegs(); setTaxon(t.code); selectTab("map"); };
      g.addEventListener("click", go); g.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
    });
    var tb = "<table><thead><tr><th>" + [L2.thInsect, L2.thGroup, L2.thClim, L2.thRisk, L2.thRiskF, L2.thHost, L2.thConf].map(esc).join("</th><th>") + "</th></tr></thead><tbody>";
    D.taxa.forEach(function (t) {
      tb += "<tr><td>" + esc(tname(t)) + " <i>(" + esc(t.sci) + ")</i></td><td>" + esc(t.group === "pest" ? L2.pest : L2.ben) + '</td><td class="n">' + nf(t.pctCur, 1) + '</td><td class="n">' + nf(t.v2.pctAgz, 1) +
        '</td><td class="n">' + nf(t.v2.pctAgzF, 1) + '</td><td class="n">' + nf(thHa(t.v2.hostRisk), 0) + "</td><td>" + esc(L2.confShort[t.conf]) + "</td></tr>";
    });
    $("cmpTable").innerHTML = tb + "</tbody></table>";
  }

  /* ---------- evaluation year ---------- */
  function monthOf(code) { var s = I.en.sched; for (var i = 0; i < s.length; i++) if (s[i][0].split(",").indexOf(code) >= 0) return i; return 11; }
  function auto(t, step) {
    var v = t.v2, w = [];
    switch (step) {
      case "data": if (t.conf === "Low") w.push("lowConf"); if (t.prFail) w.push("prFail"); if (t.nNA < 30) w.push("fewNA"); return [w.length ? "attn" : "todo", w.length ? w : ["none"]];
      case "preds": return t.novelFut >= 5 ? ["attn", ["novel"]] : ["todo", ["none"]];
      case "bio": return v.ddReq ? ["prog", ["ddDone"]] : ["todo", ["ddTodo"]];
      case "host": return ["prog", ["hostDraft"]];
      case "valid": return t.code === "OWBM" ? ["prog", ["midge"]] : ["todo", ["none"]];
      case "spread": if (t.group !== "pest") return ["na", ["benef"]]; if (v.migrant) return ["na", ["migr"]]; return v.spread ? ["prog", ["pubRate"]] : ["todo", ["noRate"]];
      default: return ["todo", ["none"]];
    }
  }
  function loadEv() { try { var x = JSON.parse(localStorage.getItem(STORE) || "{}"); return x && x.items ? x : { items: {} }; } catch (e) { return { items: {} }; } }
  function saveEv(ev) { ev.version = 1; ev.saved = new Date().toISOString(); try { localStorage.setItem(STORE, JSON.stringify(ev)); evMsg(T("evSaved")); } catch (e) { evMsg(String(e)); } }
  function evMsg(m) { $("evMsg").textContent = m; setTimeout(function () { if ($("evMsg").textContent === m) $("evMsg").textContent = ""; }, 3000); }
  function eff(ev, t, step) { var it = ev.items[t.code]; return it && it[step] ? it[step] : auto(t, step)[0]; }
  function ordered() { return D.taxa.slice().sort(function (a, b) { return monthOf(a.code) - monthOf(b.code) || D.taxa.indexOf(a) - D.taxa.indexOf(b); }); }
  function renderEval() {
    var L2 = I[S.lang], ev = loadEv(), h, done = 0, total = 0, attn = 0;
    h = "<table><thead><tr><th>" + esc(L2.evMonth) + "</th><th>" + esc(L2.evSpecies) + "</th><th>" + esc(L2.evFocus) + "</th></tr></thead><tbody>";
    L2.sched.forEach(function (s, i) { h += "<tr><td>" + esc(L2.months[i]) + " 2027</td><td>" + (s[0] ? s[0].split(",").map(function (c) { return esc(tname(byCode[c])); }).join(", ") : "–") + "</td><td>" + esc(s[1]) + "</td></tr>"; });
    $("evSched").innerHTML = h + "</tbody></table>";
    h = "<table><thead><tr><th>" + esc(L2.evMonth) + "</th><th>" + esc(L2.evSpecies) + "</th>";
    STEPS.forEach(function (st) { h += '<th title="' + esc(L2.stepsX[st]) + '">' + esc(L2.steps[st]) + "</th>"; });
    h += "<th>" + esc(L2.evNotes) + "</th></tr></thead><tbody>";
    ordered().forEach(function (t) {
      h += "<tr><td>" + esc(L2.months[monthOf(t.code)].substr(0, 3)) + '</td><td class="sp"><b>' + esc(tname(t)) + "</b><br><i>" + esc(t.sci) + "</i></td>";
      STEPS.forEach(function (st) {
        var a = auto(t, st), cur = eff(ev, t, st), edited = !!(ev.items[t.code] && ev.items[t.code][st]);
        if (cur !== "na") { total++; if (cur === "done") done++; if (cur === "attn") attn++; }
        var tipTxt = fmt(L2.evAutoTip, { why: a[1].map(function (k) { return L2.why[k]; }).join("; ") });
        h += '<td><select data-code="' + t.code + '" data-step="' + st + '" class="s-' + cur + (edited ? " edited" : "") + '" title="' + esc(tipTxt) + '" aria-label="' + esc(tname(t) + " – " + L2.steps[st]) + '">';
        ["todo", "prog", "done", "attn", "na"].forEach(function (o) { h += '<option value="' + o + '"' + (o === cur ? " selected" : "") + ">" + esc(L2.st[o]) + "</option>"; });
        h += "</select></td>";
      });
      var notes = (ev.items[t.code] && ev.items[t.code].notes) || "";
      h += '<td><textarea data-code="' + t.code + '" aria-label="' + esc(tname(t) + " – " + L2.evNotes) + '">' + esc(notes) + "</textarea></td></tr>";
    });
    $("evTable").innerHTML = h + "</tbody></table>";
    $("evProgress").textContent = fmt(L2.evProgress, { done: done, total: total, attn: attn });
    Array.prototype.forEach.call(document.querySelectorAll("#evTable select"), function (s) {
      s.addEventListener("change", function () { var e2 = loadEv(), c = s.getAttribute("data-code"), st = s.getAttribute("data-step"); e2.items[c] = e2.items[c] || {};
        if (s.value === auto(byCode[c], st)[0]) delete e2.items[c][st]; else e2.items[c][st] = s.value; saveEv(e2); renderEval(); }); });
    Array.prototype.forEach.call(document.querySelectorAll("#evTable textarea"), function (ta) {
      ta.addEventListener("change", function () { var e2 = loadEv(), c = ta.getAttribute("data-code"); e2.items[c] = e2.items[c] || {}; e2.items[c].notes = ta.value; saveEv(e2); }); });
    h = "<table><thead><tr><th>" + [L2.thInsect, L2.evThHost, L2.evThDD, L2.evThSpread, L2.evThMig].map(esc).join("</th><th>") + "</th></tr></thead><tbody>";
    D.taxa.forEach(function (t) { h += "<tr><td>" + esc(tname(t)) + " <i>(" + esc(t.sci) + ")</i></td><td>" + esc(hostName(t.v2.host)) + (t.v2.prey ? " + " + esc(L2.preyTxt) : "") + "</td><td>" + ddText(t) + "</td><td>" + spreadText(t) + "</td><td>" + (t.v2.migrant ? "✓" : "") + "</td></tr>"; });
    $("evParamsT").innerHTML = h + "</tbody></table>";
  }
  function download(name, text, type) { var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([text], { type: type })); a.download = name; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500); }
  $("evCsv").addEventListener("click", function () {
    var ev = loadEv(), q = function (s) { return '"' + String(s).replace(/"/g, '""') + '"'; };
    var rows = [["code", "species_en", "species_fr", "month_2027"].concat(STEPS).concat(["notes"]).join(",")];
    ordered().forEach(function (t) { rows.push([t.code, q(t.en), q(t.fr), I.en.months[monthOf(t.code)]].concat(STEPS.map(function (st) { return eff(ev, t, st); })).concat([q((ev.items[t.code] && ev.items[t.code].notes) || "")]).join(",")); });
    download("IRIS_v2_evaluation_2027.csv", "﻿" + rows.join("\r\n"), "text/csv;charset=utf-8");
  });
  $("evJson").addEventListener("click", function () {
    var ev = loadEv(), out = { tool: "IRIS SDM v2", kind: "evaluation-2027", exported: new Date().toISOString(), statusCodes: Object.keys(I.en.st), steps: STEPS, items: {} };
    D.taxa.forEach(function (t) { var o = {}; STEPS.forEach(function (st) { o[st] = eff(ev, t, st); }); o.notes = (ev.items[t.code] && ev.items[t.code].notes) || ""; out.items[t.code] = o; });
    download("IRIS_v2_evaluation_2027.json", JSON.stringify(out, null, 2), "application/json");
  });
  $("evFile").addEventListener("change", function (e) {
    var f = e.target.files[0]; if (!f) return; var rd = new FileReader();
    rd.onload = function () {
      try { var x = JSON.parse(rd.result); if (x.kind !== "evaluation-2027" || !x.items) throw 0; var ev = { items: {} };
        Object.keys(x.items).forEach(function (c) { if (!byCode[c]) return; var it = {}; STEPS.forEach(function (st) { var v = x.items[c][st]; if (I.en.st[v] && v !== auto(byCode[c], st)[0]) it[st] = v; });
          if (typeof x.items[c].notes === "string" && x.items[c].notes) it.notes = x.items[c].notes; ev.items[c] = it; });
        saveEv(ev); renderEval(); evMsg(T("evImported")); } catch (err) { evMsg(T("evBadFile")); }
      e.target.value = ""; };
    rd.readAsText(f);
  });
  $("evReset").addEventListener("click", function () { if (confirm(T("evResetQ"))) { try { localStorage.removeItem(STORE); } catch (e) {} renderEval(); } });

  /* ---------- tabs, language ---------- */
  var TABS = ["map", "spread", "compare", "eval", "about"];
  function selectTab(name) {
    TABS.forEach(function (n) { $("tab-" + n).setAttribute("aria-selected", n === name); });
    var view = name === "spread" ? "map" : name;
    ["map", "compare", "eval", "about"].forEach(function (n) { $("view-" + n).hidden = n !== view; });
    $("view-map").setAttribute("aria-labelledby", "tab-" + (name === "spread" ? "spread" : "map"));
    if (view === "map") {
      var m = name === "spread" ? "spread" : "map";
      if (m !== S.mode) { S.mode = m; S.sp.placing = m === "spread" && !S.sp.pt; $("mapCtl").hidden = m === "spread"; $("spreadCtl").hidden = m !== "spread"; drawLayers(); runSpread(); renderSpread(); syncPlacing(); }
      setTimeout(function () { map.invalidateSize(); }, 0);
    }
    if (name === "eval") renderEval();
    if (location.hash !== "#v-" + name) history.replaceState(null, "", location.search + "#v-" + name);
  }
  TABS.forEach(function (n) { $("tab-" + n).addEventListener("click", function () { selectTab(n); }); });
  function applyLang() {
    document.documentElement.lang = S.lang;
    Array.prototype.forEach.call(document.querySelectorAll("[data-i18n]"), function (el) { var v = T(el.getAttribute("data-i18n")); if (typeof v === "string") el.textContent = v; });
    $("langBtn").textContent = S.lang === "fr" ? "English" : "Français"; $("langBtn").lang = S.lang === "fr" ? "en" : "fr";
    document.title = S.lang === "fr" ? "IRIS v2 – Risque d’établissement, propagation et cultures touchées (prototype)" : "IRIS v2 – Insect establishment risk, spread and crop impact (prototype)";
    $("aboutBody").innerHTML = T("about"); $("footer").textContent = T("footer");
    var rl = "<ul>"; Object.keys(M.refs).forEach(function (k) { var r = M.refs[k]; rl += '<li>' + esc(r.txt) + ' <a href="' + esc(r.url) + '" target="_blank" rel="noopener">' + esc(r.url) + "</a></li>"; });
    $("refList").innerHTML = rl + "</ul>";
    fillSelect(); renderCard(); renderCompare(); renderSpread(); legend.update(); syncPlacing();
    if (!$("view-eval").hidden) renderEval();
  }
  $("langBtn").addEventListener("click", function () { S.lang = S.lang === "fr" ? "en" : "fr"; syncURL(); applyLang(); });

  syncSegs(); syncChecks(); applyLang(); drawLayers();
  var h0 = location.hash.replace("#", "").replace("v-", ""); selectTab(TABS.indexOf(h0) >= 0 ? h0 : "map");
  window.IRIS_APP = { state: S, byCode: byCode, u16: u16, u8: u8, impArr: impArr, dijkstra: dijkstra, placePoint: placePoint, selectTab: selectTab, setTaxon: setTaxon };
})();
