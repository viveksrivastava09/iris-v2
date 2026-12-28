/* IRIS v7 – application logic: establishment-risk map, spread & crop-impact simulator, comparison, 2027 evaluation tracker (EN/FR).
   The Surveys tab (IRIS field survey, Midgebusters) lives in surveys.js and is driven from selectTab/applyLang below. */
(function () {
  "use strict";
  var D = window.IRIS_DATA, I = window.IRIS_I18N, IMG = window.IRIS_IMG || null, M = D.meta, G = D.grid;
  var K = window.IRIS_KNOW, F = window.IRIS_FARM, PRV = ["AB", "SK", "MB"];
  var PAL = { pest: ["#FED976", "#FD8D3C", "#BD0026"], beneficial: ["#C7E9C0", "#74C476", "#006D2C"] };
  var EXCL = ["#C8C8C8", "#9EBCDA", "#D8C3A5"], EXCLB = ["#7F7F7F", "#9EBCDA", "#D8C3A5"],HOSTPAL = ["#F6E8C3", "#DFC27D", "#BF812D", "#8C510A"];
  var ARR = ["#3F007D", "#5E3C99", "#807DBA", "#9E9AC8", "#C6C4E0"];
  var MAXJUMP = 40, STEPS = ["data", "preds", "bio", "host", "expert", "valid", "spread", "final"], STORE = "iris-v5-eval-2027";
  var qs = new URLSearchParams(location.search);
  var S = {
    lang: qs.get("lang") === "fr" ? "fr" : "en", code: (qs.get("sp") || "").toUpperCase(),
    lay: ["risk", "clim", "host"].indexOf(qs.get("lay")) >= 0 ? qs.get("lay") : "risk",
    per: ["cur", "fut", "hi"].indexOf(qs.get("per")) >= 0 ? qs.get("per") : "cur", opacity: 0.85, excl: true, novel: true, mode: "map",
    sp: { pt: null, placing: false, basis: null, rate: null, years: 20, res: null, msg: null },
    fm: { loc: null, crops: [] }     // my-farm location is kept in memory only (never in the URL or storage)
  };
  // shareable spread scenario: ?pt=lat,lng&rate=km_per_yr&yrs=n&basis=risk|hb
  (function () { var p = (qs.get("pt") || "").split(",").map(Number), r = +qs.get("rate"), y = +qs.get("yrs"), b = qs.get("basis");
    if (p.length === 2 && isFinite(p[0]) && isFinite(p[1])) S.sp.pt = { latlng: { lat: p[0], lng: p[1] } };
    if (r >= 1 && r <= 150) S.sp.rate = Math.round(r); if (y >= 1 && y <= 30) S.sp.years = Math.round(y); if (b === "risk" || b === "hb") S.sp.basis = b; })();
  var byCode = {}; D.taxa.forEach(function (t) { byCode[t.code] = t; });
  // field names by climate period: current, 2050s SSP2-4.5 (fut), 2050s SSP5-8.5 (hi; the published pea aphid map uses SSP3-7.0)
  var PX = { cur: { s: "", g: "gc", r: "rc", i: "ic", p: "pctCur", d: "c" }, fut: { s: "F", g: "gf", r: "rf", i: "if", p: "pctFut", d: "f" }, hi: { s: "H", g: "gh", r: "rh", i: "ih", p: "pctHi", d: "h" } };
  if (!byCode[S.code]) S.code = "OWBM";
  var T = function (k) { return I[S.lang][k]; };
  // beneficial insects (2026-12-09): their map is biocontrol potential (documented presence x aphid prey), never "establishment risk";
  // TB returns the beneficial wording (i18n benL) when the insect is a beneficial and such wording exists, else the normal text
  var isBen = function (t) { return !!t && t.group === "beneficial"; };
  var TB = function (t, k) { var b = I[S.lang].benL; return isBen(t) && b && b[k] !== undefined ? b[k] : I[S.lang][k]; };
  var benHasR = function (t) { return isBen(t) && !!t.ben && PRV.some(function (p) { return t.ben.status[p] === "R"; }); };
  // the IRIS pests the AAFC field guide names as this beneficial's prey (data.js ben.prey; 08e_ben_prey_guide.py)
  var preyNames = function (t) { return t.ben.prey.map(function (c) { return tname(byCode[c]); }).join(", "); };
  var benPreyTxt = function (t) { return fmt(TB(t, "preyTxt"), { list: preyNames(t), n: t.ben.prey.length }); };
  var $ = function (id) { return document.getElementById(id); };
  var loc = function () { return S.lang === "fr" ? "fr-CA" : "en-CA"; };
  var nf = function (x, d) { return Number(x).toLocaleString(loc(), { minimumFractionDigits: d, maximumFractionDigits: d }); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var fmt = function (s, o) { return String(s).replace(/\{(\w+)\}/g, function (m, k) { return o[k] !== undefined ? o[k] : m; }); };
  var tname = function (t) { return S.lang === "fr" ? t.fr : t.en; };
  var hostName = function (h) { return S.lang === "fr" ? M.hosts[h].fr : M.hosts[h].en; };
  var thHa = function (km2) { return km2 / 10; };                      // km2 -> thousand ha
  var mAc = function (km2) { return km2 * 100 * 2.4710538 / 1e6; };   // km2 -> million acres
  var P = function (v, d) { return esc(fmt(I[S.lang].pct, { p: nf(v, d) })); };   // "80%" in English, "80 %" in French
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
  function impArr(t, basis, per) { return u16(basis === "hb" ? M.hb[t.v2.hb][PX[per].d] : t.v2[PX[per].i]); }
  var rowLat = function (r) { return G.ymax - (r + 0.5) * G.res; };
  var kmx = function (r) { return 111.320 * Math.cos(rowLat(r) * Math.PI / 180) * G.res; }, KMY = 110.574 * G.res;
  function cellOf(latlng) { var c = Math.floor((latlng.lng - G.xmin) / G.res), r = Math.floor((G.ymax - latlng.lat) / G.res); return (c < 0 || r < 0 || c >= G.w || r >= G.h) ? -1 : r * G.w + c; }
  function clsIndex(v, t) { if (v < t.brks[0]) return 0; if (v < t.brks[1]) return 1; if (v < t.brks[2]) return 2; return 3; }

  /* ---------- map ---------- */
  var PHONE = window.innerWidth < 700, HOME = PHONE ? [46.3, -106.5] : [52.3, -106.5], Z0 = PHONE ? 4 : 5;   // phones: all three Prairie provinces in view, above the legend
  var map = L.map("map", { zoomControl: true, minZoom: 4, maxZoom: 9, maxBounds: [[PHONE ? 20 : 35, -145], [68, -70]] }).setView(HOME, Z0);
  var userMoved = false;
  map.on("dragstart zoomstart", function () { userMoved = true; });
  if (window.ResizeObserver) new ResizeObserver(function () { map.invalidateSize({ pan: true }); }).observe($("map"));
  window.addEventListener("load", function () { map.invalidateSize(false); if (!userMoved) map.setView(HOME, Z0, { animate: false }); });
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
    if (lay === "risk") { addOv("risk_" + t.code + "_" + S.per, S.opacity); if (S.excl || S.mode !== "map") addOv("excl_" + t.code + "_" + S.per, S.mode === "spread" ? 0.6 : 1); }
    else if (lay === "clim") { addOv("clim_" + t.code + "_" + S.per, S.opacity); if (S.novel) addOv("clim_" + t.code + "_novel_" + S.per, 0.9); }
    else addOv("host_" + t.v2.host, S.opacity);
    if (arrLayer) arrLayer.bringToFront();
    legend.update(); map.closePopup();
  }
  var legend = L.control({ position: "bottomright" });
  legend.onAdd = function () { this._div = L.DomUtil.create("div", "legend"); return this._div; };
  // legend line for the period; a published map has its own period and climate models
  function perSub(t) { var pl = !isBen(t) && t.ver === "pub" && I[S.lang].legPub[t.code]; return (pl && pl[S.per]) || T("legSub")[S.per]; }
  function curLay() { return S.mode === "spread" ? (spBasis() === "hb" ? "host" : "risk") : S.mode === "farm" ? "risk" : S.lay; }
  legend.update = function () {
    var lay = curLay(); var t = byCode[S.code], h = "", i;
    if (S.mode === "spread" && S.sp.res) {
      h += "<b>" + esc(T("spLegend")) + "</b><div class=\"arrleg\">";
      S.sp.res.bins.forEach(function (b, k) { h += '<div><i style="background:' + ARR[k] + '"></i>' + esc(b) + "</div>"; });
      h += "</div>";
    }
    if (lay === "risk") {
      var rcl = TB(t, "riskCls"), xcl = TB(t, "exclCls");
      h += "<b>" + esc(TB(t, "legRisk")) + "</b>";
      for (i = 3; i >= 1; i--) h += '<div><i style="background:' + PAL[t.group][i - 1] + '"></i>' + esc(rcl[i]) + "</div>";
      if (S.excl || S.mode !== "map") for (i = 0; i < 3; i++) {
        if (isBen(t)) { if (i === 0 && !benHasR(t)) continue; }   // 1 = code 5: documented, prey at risk, no record within 50 km
        else { if (i === 1 && !t.v2.ddReq) continue; if (i === 2 && !t.v2.prey) continue; }
        h += '<div><i style="background:' + (isBen(t) ? EXCLB : EXCL)[i] + ';opacity:.75"></i>' + esc(xcl[i]) + "</div>"; }
    } else if (lay === "clim") {
      h += "<b>" + esc(isBen(t) ? TB(t, "hValid") : T("legClim")) + "</b>";
      for (i = 3; i >= 1; i--) h += '<div><i style="background:' + PAL[t.group][i - 1] + '"></i>' + esc(T("climCls")[i]) + "</div>";
      if (S.novel) h += '<div><i class="hatch"></i>' + esc(T("legNovel")) + "</div>";
    } else {
      h += "<b>" + esc(T("legHost")) + "</b><div class=\"sub\" style=\"margin:0 0 2px\">" + esc(hostName(t.v2.host)) + "</div>";
      for (i = 3; i >= 0; i--) h += '<div><i style="background:' + HOSTPAL[i] + '"></i>' + esc(T("hostCls")[i]) + "</div>";
    }
    if (lay !== "host") h += '<div class="sub">' + esc(perSub(t)) + "</div>";
    if (lay !== "clim") h += '<div class="sub">' + esc(lay === "risk" ? TB(t, "legCanada") : T("legCanada")) + "</div>";
    this._div.innerHTML = h;
  };
  legend.addTo(map);

  map.on("click", function (e) {
    if (S.mode === "spread" && S.sp.placing) { placePoint(e.latlng); return; }
    if (S.mode === "farm") { setFarmPoint(e.latlng, null, false); return; }
    var t = byCode[S.code], k = cellOf(e.latlng); if (k < 0) return;
    var h = "<b>" + esc(tname(t)) + "</b><br><span style=\"color:#555\">" + esc(T("popTitle")) + "</span><br>";
    var gc = u8(t[PX[S.per].g])[k];
    if (gc === 255) { popup.setLatLng(e.latlng).setContent(h + esc(T("popNone"))).openOn(map); return; }
    h += esc(isBen(t) ? TB(t, "hValid") : T("popClim")) + ": <b>" + nf(gc / 100, 2) + "</b> (" + esc(T("climCls")[clsIndex(gc / 100, t)]) + ")<br>";
    var rc = u8(t.v2[PX[S.per].r])[k];
    if (rc === 255) h += '<span style="color:#555">' + esc(T("popOutside")) + "</span>";
    else {
      var lab = rc === 0 ? T("popNoRisk") : rc <= 3 ? TB(t, "riskCls")[rc] : rc === 7 ? TB(t, "popOut") : TB(t, "exclCls")[rc - 4];
      h += esc(TB(t, "popRisk")) + ": <b>" + esc(lab) + "</b><br>";
      var hk = u16(M.hosts[t.v2.host].g)[k] / 10, area = kmx(Math.floor(k / G.w)) * KMY;
      h += esc(T("popHost")) + " (" + esc(hostName(t.v2.host)) + "): <b>" + nf(hk, hk < 10 ? 1 : 0) + " km²</b> (" + P(100 * hk / area, 1) + ")<br>";
      if (t.v2.ddReq) { var dd = M.dd[t.v2.ddtag], v = u16(dd[PX[S.per].d])[k];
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
  function setTaxon(code) { S.code = code; $("taxonSel").value = code; S.sp.basis = null; S.sp.rate = null; syncURL(); drawLayers(); renderCard(); runSpread(); renderSpread(); if (S.mode === "farm") renderFarm(); }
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

  /* ---------- Prairie knowledge: documented status, Prairie confidence, links, sighting reports ---------- */
  function inProv(codes) {     // "in Alberta, Saskatchewan and Manitoba" / "en Alberta, en Saskatchewan et au Manitoba"
    var L2 = I[S.lang], parts = codes.map(function (p) { return S.lang === "fr" ? L2.provIn[p] : L2.provName[p]; });
    var s = parts.length > 1 ? parts.slice(0, -1).join(", ") + (S.lang === "fr" ? " et " : " and ") + parts[parts.length - 1] : parts[0];
    return S.lang === "fr" ? s : "in " + s;
  }
  function prConf(t) {         // rule documented in About and in knowledge.js ("rule")
    if (isBen(t)) { var wk = (t.ben && t.ben.weak) || []; return { c: t.conf, why: wk.length ? [{ k: "weak", p: wk }] : [] }; }   // biocontrol-potential map rating (t08b)
    var R = K.rule, st = K.status[t.code], n = t.prN || 0, why = [];
    if (n < R.lowRecords) why.push({ k: "few", n: n });
    if (t.prFail) why.push({ k: "prFail", n: n, cap: t.prCap });
    PRV.forEach(function (p) { var v = F.pctProv[t.code][p][0]; if ((st[p] === "P" || st[p] === "S") && v < R.minPct) why.push({ k: "missed", p: p, v: v }); });
    if (why.length) return { c: "Low", why: why };
    if (t.conf === "High" && n < R.capRecords) return { c: "Moderate", why: [{ k: "capped", n: R.capRecords }] };
    return { c: t.conf, why: [] };
  }
  function prWhyText(w) {
    var L2 = I[S.lang];
    if (w.k === "few") return w.n === 0 ? L2.pcWhy.none : fmt(L2.pcWhy.few, { n: w.n });
    if (w.k === "prFail") return fmt(L2.pcWhy.prFail, { p: pctTxt(w.cap), n: w.n });
    if (w.k === "missed") return fmt(L2.pcWhy.missed, { inprov: inProv([w.p]), p: pctTxt(w.v) });
    if (w.k === "weak") return fmt(L2.benL.pcWhy.weak, { inprov: inProv(w.p) });
    return fmt(L2.pcWhy.capped, { n: w.n });
  }
  function pcWhyAll(t, pc) { var L2 = I[S.lang]; return pc.why.length ? pc.why.map(prWhyText).join("; ") : isBen(t) ? fmt(L2.benL.pcWhy.ok, { docd: benHasR(t) ? inProv(PRV.filter(function (p) { return t.ben.status[p] === "P"; })) : L2.benL.pcWhy.every }) : L2.pcWhy.ok; }
  // share in percent: one decimal below 10, "<0.1" for tiny non-zero shares
  function pctTxt(v) { return fmt(I[S.lang].pct, { p: v > 0 && v < 0.05 ? "<" + nf(0.1, 1) : nf(v, v > 0 && v < 10 ? 1 : 0) }); }
  function underProv(t) { if (isBen(t)) return []; var st = K.status[t.code]; return PRV.filter(function (p) { return (st[p] === "P" || st[p] === "S") && F.pctProv[t.code][p][0] < K.rule.minPct; }); }
  function srcLink(key) { var s = K.src[key]; return '<a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(S.lang === "fr" ? s.fr : s.en) + "</a>" + esc(I[S.lang].extLang); }
  function refLink(key) { var r = M.refs[key]; return r ? '<a href="' + esc(r.url) + '" target="_blank" rel="noopener" title="' + esc(r.txt) + '">' + esc(r.short) + "</a>" : ""; }
  function statusText(t, p) { var L2 = I[S.lang], s = K.status[t.code][p] || "X"; return fmt(L2.known[s], { inprov: inProv([p]), prov: L2.provName[p] }); }
  function reportURL(t) {
    if (!K.report.enabled) return null;
    var q = t.group === "pest" ? "field:pest_species=" + encodeURIComponent(K.report.pest[t.code])
      : "field:beneficials_seen=yes&field:beneficial_types=" + encodeURIComponent(K.report.ben[t.code]);
    return K.report.url + "?" + q;
  }
  function reportHTML(t) { var u = reportURL(t), L2 = I[S.lang]; return u ? '<p class="small"><a class="rp" href="' + esc(u) + '" target="_blank" rel="noopener">' + esc(L2.rpBtn) + "</a> · " + esc(L2.rpNote) + "</p>" : ""; }
  function linksHTML(t) { var ks = K.links[t.code] || []; return ks.length ? '<ul class="lk">' + ks.map(function (k) { return "<li>" + srcLink(k) + "</li>"; }).join("") + "</ul>" : ""; }
  function prairieHTML(t) {
    var L2 = I[S.lang], st = K.status[t.code], pc = prConf(t), up = underProv(t), h = "<h3>" + esc(L2.hPrairie) + "</h3>";
    h += '<table class="m"><tr><th></th><th></th><th class="n">' + esc(TB(t, "pctZoneProv")) + "</th></tr>";
    PRV.forEach(function (p) { h += "<tr><td>" + esc(L2.provName[p]) + "</td><td>" + esc(statusText(t, p)) + '</td><td class="n">' + esc(pctTxt(F.pctProv[t.code][p][0])) + "</td></tr>"; });
    h += "</table>";
    if (up.length) h += '<div class="note warn">' + esc(fmt(L2.underNote, { inprov: inProv(up) })) + "</div>";
    if (st[S.lang]) h += '<p class="small" style="margin:4px 0">' + esc(st[S.lang]) + "</p>";
    if (st.src.length) h += '<p class="small" style="margin:4px 0">' + esc(L2.srcLabel) + st.src.map(srcLink).join("; ") + "</p>";
    h += '<p class="small" style="margin:4px 0"><b>' + esc(L2.pc[pc.c]) + "</b>: " + esc(pcWhyAll(t, pc)) + "</p>";
    h += "<h3>" + esc(L2.hLinks) + "</h3>" + linksHTML(t) + reportHTML(t);
    return h;
  }

  /* ---------- insect card ---------- */
  function ddText(t) {
    if (!t.v2.ddReq) return T("ddNone");
    var dd = M.dd[t.v2.ddtag], r = M.refs[t.v2.ddSrc];
    var s = fmt(T("ddFmt"), { req: nf(t.v2.ddReq, t.v2.ddReq % 1 ? 1 : 0), base: nf(dd.base, dd.base % 1 ? 1 : 0), upper: dd.upper ? fmt(T("ddUpper"), { u: nf(dd.upper, dd.upper % 1 ? 1 : 0) }) : "", what: t.v2.ddWhat });
    return esc(s) + (r ? ' · <a href="' + esc(r.url) + '" target="_blank" rel="noopener" title="' + esc(r.txt) + '">' + esc(shortRef(r)) + "</a>" : "");
  }
  function shortRef(r) { return r.short; }
  /* v7 model rows (PROTOCOL_v7): skill on pooled held-out predictions (no run is chosen by its own fold), skill by algorithm, Prairie hold-out, predictors,
     R9 checks; for a published map (R10) its citation and why our own model was not used. Pass/fail marks are words, never colour alone. */
  function okTxt(v) { var L2 = I[S.lang]; return v === true || v === "True" ? L2.r9ok : v === false || v === "False" ? L2.r9fail : L2.r9na; }
  function mdlRows(t) {
    var L2 = I[S.lang], m = t.mdl, r = m.r9, h = "", row = function (k, v, n) { return "<tr><td>" + esc(k) + "</td><td" + (n ? ' class="n"' : "") + ">" + v + "</td></tr>"; };
    if (t.ver === "pub") {
      h += row(L2.verRow, esc(fmt(L2.verPub, { cite: m.pub.cite })));
      h += row(L2.pubMethodRow, esc(m.pub.method));
      h += row(L2.pubFutRow, esc(m.pub.fut));
      h += row(L2.pubWhyRow, esc(fmt(L2.pubWhy, { z: nf(m.pub.own.zone, 0), k: m.pub.own.kappa == null ? "–" : nf(m.pub.own.kappa, 2) })));
    } else {
      if (isBen(t) && m.modelConf) h += row(L2.thConf, esc(L2.confShort[m.modelConf]));   // climate model kept for reference; not the map
      h += row(L2.verRow, esc(m.s2 ? fmt(L2.verS2, { m: L2.algName[m.s2.win], p: nf((t.vars || []).length, 0) }) + (m.s2.mem.some(function (a) { return a.slice(0, 3) === "PFN"; }) ? " Built with PriorLabs-TabPFN." : "") : L2.verV7));
      h += row(L2.ensRow, esc(fmt(L2.ensTxt, { tss: nf(t.tss, 2), auc: nf(t.auc, 2), cbi: nf(t.cbi, 2), lo: nf(m.fold[0], 2), hi: nf(m.fold[1], 2) })));
      h += row(L2.hoRow, esc(["GLM", "GAM", "MAXNET", "GBM", "RF", "SPL", "RFD", "XTR", "LGB", "PFN", "ICL", "MSN"].filter(function (a) { return m.ho[a] != null; }).map(function (a) { return L2.algName[a] + " " + nf(m.ho[a], 2); }).join(" · ")));
      if (m.r6fail) h += row(L2.r6Row, esc(L2.r6Fail));
      h += row(L2.phRow, esc(m.ph ? fmt(L2.phTxt, { c: nf(m.ph.cap, 0), n: nf(m.ph.n, 0), b: nf(m.ph.bg, 0), auc: nf(m.ph.auc, 2) }) : L2.phNone));
    }
    h += row(L2.recRow, nf(t.n, 0) + " (" + nf(t.nNA, 0) + ")", true);
    h += row(L2.r9Row, esc([
      !r.n ? L2.r9Anone : fmt(L2.r9A, { ok: okTxt(r.A), c: r.cap == null ? "–" : nf(r.cap, 0), n: nf(r.n, 0) }),
      fmt(L2.r9B, { ok: okTxt(r.B) }),
      r.C == null || r.C === "" ? null : fmt(L2.r9C, { ok: okTxt(r.C), k: r.kappa == null ? "–" : nf(r.kappa, 2) }),
      r.D == null ? null : fmt(L2.r9D, { ok: r.D >= 75 ? L2.r9ok : L2.r9fail, d: nf(r.D, 0), n: r.Dn == null ? "–" : nf(r.Dn, 0), src: (L2.r9Dsrc && L2.r9Dsrc[r.Dsrc]) || r.Dsrc || "" })
    ].filter(Boolean).join(" ")));
    return h;
  }
  /* predictors considered and used (t25): card section, and the tables in About */
  var PR = window.IRIS_PRED;
  function pvName(v, pub) { var L2 = I[S.lang]; return (pub && L2.pr.pv[v]) || L2.varName[v] || v; }
  function lcFirst(s) { return s.charAt(0).toLowerCase() + s.slice(1); }
  function predWhy(d, p) {
    var X = I[S.lang].pr;
    return fmt(X.why[d[1]], { x: d[1] === "r" ? d[2].map(function (v) { return lcFirst(pvName(v)); }).join(S.lang === "fr" ? " et " : " and ") : "", p: d[1] === "g" ? nf(d[2], 0) : d[1] === "i" ? pctTxt(d[2] || 0.01) : "", z: X.zone[p.prov || "all"] });
  }
  function predHTML(t) {
    var X = I[S.lang].pr, pub = t.ver === "pub", p = pub ? PR.pub[t.code] : PR.taxa[t.code], pc = pub ? p.pct : t.imp, ben = isBen(t), nd = p.drop.length, mx = pc ? pc[p.used[0]] : 0;
    var h = '<details class="tech" id="cardPred"><summary>' + esc(pub && !nd ? fmt(X.sumPub, { u: p.used.length }) : fmt(X.sum, { u: p.used.length, c: p.used.length + nd })) + "</summary>", P2 = function (s) { return '<p class="small">' + esc(s) + "</p>"; };
    h += P2((ben ? X.ben + " " : "") + (pub ? fmt(X.introPub, { cite: t.mdl.pub.cite }) : p.set === "all" ? (ben ? X.introAllB : X.introAll) : X.introList + " " + (ben ? X.triedB : X.tried)));
    h += '<table class="m pt pu"><thead><tr><th>' + esc(X.used) + '</th><th class="n" colspan="2">' + esc(pc ? (pub ? X.impPub : X.imp) : "") + "</th></tr></thead><tbody>";
    p.used.forEach(function (v) { h += '<tr data-v="' + v + '"><td' + (pc ? "" : ' colspan="3"') + ">" + esc(pvName(v, pub)) + "</td>" + (pc ? '<td class="pb"><span class="tb"><i style="width:' + (100 * pc[v] / mx).toFixed(1) + '%"></i></span></td><td class="n">' + esc(pctTxt(pc[v])) + "</td>" : "") + "</tr>"; });
    h += "</tbody></table>";
    if (!pc) h += P2(X.noImp); else if (p.used.length > 9 && !pub) h += P2(X.manyNote);
    if (pub && pc && pc.hii > 50) h += '<div class="note warn">' + esc(X.hii) + "</div>";
    if (nd) { h += '<table class="m pt pd"><thead><tr><th colspan="2">' + esc(X.drop) + "</th></tr></thead><tbody>"; p.drop.forEach(function (d) { h += '<tr data-v="' + d[0] + '"><td>' + esc(pvName(d[0], pub)) + "</td><td>" + esc(predWhy(d, p)) + "</td></tr>"; }); h += "</tbody></table>"; }
    else if (!pub) h += '<p class="small"><b>' + esc(X.drop) + "</b><br>" + esc(X.none) + "</p>";
    if (!ben) h += P2((t.v2.ddReq ? X.mapBoth : X.mapHost) + " " + X.held);
    return h + '<p><button type="button" class="sec" id="predMore">' + esc(X.more) + "</button></p></details>";
  }
  function predTables() {
    var L2 = I[S.lang], X = L2.pr, tx = D.taxa.filter(function (t) { return PR.taxa[t.code]; }), st = {};
    tx.forEach(function (t) { var p = PR.taxa[t.code]; st[t.code] = {}; p.used.forEach(function (v) { st[t.code][v] = 2; }); p.drop.forEach(function (d) { st[t.code][d[0]] = 1; }); });
    var cnt = function (v, g) { var u = 0, c = 0; tx.forEach(function (t) { if (t.group === g && st[t.code][v]) { c++; if (st[t.code][v] === 2) u++; } }); return c ? u + " / " + c : "–"; };
    var h = '<h2 id="predH" tabindex="-1">' + esc(X.h) + "</h2><p>" + esc(fmt(X.lede, { n: tx.length, l: PR.layers.length })) + '</p><p class="small">' + esc(X.defn) + '</p><div class="ptab"><table id="predList"><thead><tr>' + X.th.map(function (s) { return "<th>" + esc(s) + "</th>"; }).join("") + "</tr></thead><tbody>";
    var body = function (cell, span) { var g = "", o = ""; PR.layers.forEach(function (l) { if (l.g !== g) { g = l.g; o += '<tr class="pg"><th colspan="' + span + '">' + esc(X.grp[g]) + "</th></tr>"; } o += '<tr data-v="' + l.id + '">' + cell(l) + "</tr>"; }); return o + "</tbody></table></div>"; };
    h += body(function (l) { return "<td>" + esc(L2.varName[l.id]) + "</td><td>" + esc(X.d[l.id]) + '</td><td><a href="' + esc(X.url[l.g]) + '" target="_blank" rel="noopener">' + esc(X.src[l.g]) + '</a></td><td class="n">' + cnt(l.id, "pest") + '</td><td class="n">' + cnt(l.id, "beneficial") + "</td>"; }, 5);
    h += "<p>" + esc(X.never) + '</p><details class="tech"><summary>' + esc(X.matrix) + '</summary><p class="small pk">' + esc(X.key) + '</p><div class="ptab" tabindex="0" role="region" aria-label="' + esc(X.matrix) + '"><table id="predMx"><thead><tr><th>' + esc(X.th[0]) + "</th>" + tx.map(function (t) { return '<th class="vh"><span>' + esc(tname(t)) + "</span></th>"; }).join("") + "</tr></thead><tbody>";
    h += body(function (l) { return '<th scope="row">' + esc(L2.varName[l.id]) + "</th>" + tx.map(function (t) { var k = st[t.code][l.id] || 0, w = [X.mNo, X.mDrop, X.mUsed][k]; return '<td class="k' + k + '" title="' + esc(tname(t) + " – " + L2.varName[l.id] + ": " + w) + '"><span aria-hidden="true">' + ["", "○", "●"][k] + '</span><span class="vhid">' + esc(w) + "</span></td>"; }).join(""); }, tx.length + 1) + "</details>";
    h += "<h3>" + esc(X.pubH) + "</h3><ul>" + D.taxa.filter(function (t) { return PR.pub[t.code]; }).map(function (t) { var p = PR.pub[t.code]; return "<li><b>" + esc(tname(t)) + "</b> (" + esc(t.mdl.pub.cite) + ")" + esc(S.lang === "fr" ? "\u00a0: " : ": ") + esc(p.used.map(function (v) { return lcFirst(pvName(v, true)) + (p.pct ? " " + pctTxt(p.pct[v]) : ""); }).join(", ")) + ".</li>"; }).join("") + "</ul>";
    $("predTab").innerHTML = h;
  }
  $("card").addEventListener("click", function (e) { if (e.target && e.target.id === "predMore") { selectTab("about"); $("predH").focus({ preventScroll: true }); $("predH").scrollIntoView(); } });
  function spreadText(t) {
    if (t.v2.migrant || t.group === "beneficial") return esc(T("spreadNA"));
    if (t.v2.spread) { var r = M.refs[t.v2.spreadSrc]; return esc(fmt(T("spreadPub"), { r: t.v2.spread })) + (r ? ' · <a href="' + esc(r.url) + '" target="_blank" rel="noopener" title="' + esc(r.txt) + '">' + esc(shortRef(r)) + "</a>" : ""); }
    return esc(fmt(T("spreadPh"), { r: M.spreadPlaceholder }));
  }
  /* plain verdict, now / 2050s chart and trust line (v7 design step); every number comes from the insect's data */
  function lowerConf(a, b) { var o = ["Low", "Moderate", "High"]; return o[Math.min(o.indexOf(a), o.indexOf(b))]; }
  function trendHTML(t) {
    var G2 = I[S.lang].gl, v = t.v2, ben = isBen(t), x = [["cur", G2.now, v.pctAgz], ["fut", G2.med, v.pctAgzF], ["hi", G2.hi, v.pctAgzH]], a = x[1][2] - x[0][2], b = x[2][2] - x[0][2];
    var k = Math.abs(a) < 5 && Math.abs(b) < 5 ? "same" : a >= 0 && b >= 0 ? "up" : a <= 0 && b <= 0 ? "down" : "mix";
    var h = '<div class="trend' + (ben ? " ben" : "") + '" role="img" aria-label="' + esc((ben ? G2.trendB : G2.trend) + ": " + x.map(function (r) { return r[1] + " " + pctTxt(r[2]); }).join(", ")) + '">';
    x.forEach(function (r) { h += '<div class="tr' + (r[0] === S.per ? " on" : "") + '"><span class="tl">' + esc(r[1]) + '</span><span class="tb"><i style="width:' + Math.max(0, Math.min(100, r[2])).toFixed(1) + '%"></i></span><span class="tv">' + esc(pctTxt(r[2])) + "</span></div>"; });
    return h + '</div><p class="small">' + esc(fmt(G2[k], { a: pctTxt(x[1][2]), b: pctTxt(x[2][2]) })) + "</p>";
  }
  function trustHTML(t, pc) {
    var G2 = I[S.lang].gl, c = isBen(t) ? t.conf : lowerConf(t.conf, pc.c), why = isBen(t) || pc.why.length ? pcWhyAll(t, pc) : "";
    if (!isBen(t) && t.mdl && t.mdl.r6fail && t.ver !== "pub") why = (why ? why + "; " : "") + I[S.lang].r6Fail;
    return '<div class="trust t-' + c + '"><b>' + esc(G2.trust) + "</b><p>" + esc(G2["t" + c]) + "</p>" + (why ? '<p class="small">' + esc(G2.why + why) + "</p>" : "") + "</div>";
  }
  function renderCard() {
    var t = byCode[S.code], v = t.v2, L2 = I[S.lang], h = "", fut = S.per !== "cur";
    h += "<h2>" + esc(tname(t)) + "</h2><p class=\"sci\">" + esc(t.sci) + "</p>";
    h += '<div class="badges"><span class="badge ' + (t.group === "pest" ? "b-pest" : "b-ben") + '">' + esc(t.group === "pest" ? L2.pest : L2.ben) + "</span>";
    if (v.migrant) h += '<span class="badge b-mig">' + esc(L2.migrant) + "</span>";
    var pc = prConf(t), ben = isBen(t);
    if (ben) h += '<span class="badge b-' + t.conf + '" title="' + esc(pcWhyAll(t, pc)) + '">' + esc(L2.benL.conf[t.conf]) + "</span></div>";   // one rating: the biocontrol-potential map
    else {
      h += '<span class="badge b-' + t.conf + '">' + esc(L2.conf[t.conf]) + "</span>";
      h += '<span class="badge b-' + pc.c + '" title="' + esc(pcWhyAll(t, pc)) + '">' + esc(L2.pc[pc.c]) + "</span></div>";
    }
    h += '<div class="kpis"><div class="kpi kmain"><div class="v">' + P(v["pctAgz" + PX[S.per].s], 0) + '</div><div class="l">' + esc(fut ? TB(t, "kRiskF") : TB(t, "kRisk")) + '</div><div class="s">' + esc(fmt(TB(t, "kClim"), { p: nf(t[PX[S.per].p], 0) })) + "</div></div>";
    h += "</div>" + trendHTML(t) + trustHTML(t, pc);
    var hk = v["hostRisk" + PX[S.per].s];
    h += '<div class="kpis"><div class="kpi"><div class="v">' + nf(thHa(hk) / 1000, 2) + " " + esc(L2.mHa) + '</div><div class="l">' + esc(fut ? TB(t, "kHostF") : TB(t, "kHost")) + '</div><div class="s">' + nf(mAc(hk), 2) + " " + esc(L2.mAc) + " · " + P(100 * hk / Math.max(1, v.hostKm2), 0) + "</div></div></div>";
    if (fut) h += '<p class="small">' + esc(perSub(t)) + "</p>";
    if (v.migrant) h += '<div class="note sp">' + esc(L2.migrantNote) + "</div>";
    if (L2.caveat[t.code]) h += '<div class="note warn">' + esc(L2.caveat[t.code]) + "</div>";
    h += prairieHTML(t);
    h += predHTML(t) + '<details class="tech"><summary>' + esc(L2.gl.tech) + "</summary>";
    if (ben) {
      var docP = PRV.filter(function (p) { return t.ben.status[p] === "P"; });
      h += "<h3>" + esc(TB(t, "hWhat")) + "</h3><p class=\"small\" style=\"margin:2px 0\">" + esc(fmt(L2.benL.what, { inprov: inProv(docP), b: nf(v.riskKm2, 0), p: nf(v.pctAgz, 1), q: nf(t.ben.pctNoRec, 1), km: t.ben.recKm,
        n: nf(t.ben.nrec.AB + t.ben.nrec.SK + t.ben.nrec.MB, 0), ab: nf(t.ben.nrec.AB, 0), sk: nf(t.ben.nrec.SK, 0), mb: nf(t.ben.nrec.MB, 0) }) + (benHasR(t) ? L2.benL.whatR : "")) + "</p>";
    } else
      h += "<h3>" + esc(L2.hWhat) + "</h3><p class=\"small\" style=\"margin:2px 0\">" + esc(fmt(L2.climVsRisk, { a: nf(v.climKm2, 0), b: nf(v.riskKm2, 0) })) + " " +
        esc(fmt(L2.removed, { nohost: nf(v.noHostKm2, 0), cool: nf(v.coolKm2, 0), prey: v.prey ? fmt(L2.removedPrey, { p: nf(v.noPreyKm2, 0) }) : "" })) + "</p>";
    h += "<h3>" + esc(L2.hBio) + "</h3><table class=\"m\">";
    if (!ben) {
      h += "<tr><td>" + esc(L2.hostRow) + "</td><td>" + esc(hostName(v.host)) + "</td></tr>";
      h += "<tr><td>" + esc(L2.ddRow) + "</td><td>" + ddText(t) + "</td></tr>";
    }
    if (v.prey) h += "<tr><td>" + esc(L2.preyRow) + "</td><td>" + esc(ben ? benPreyTxt(t) : TB(t, "preyTxt")) + "</td></tr>";
    h += "<tr><td>" + esc(L2.spreadRow) + "</td><td>" + spreadText(t) + "</td></tr></table>";
    h += "<h3>" + esc(TB(t, "hValid")) + "</h3><table class=\"m\">";
    h += mdlRows(t) + "</table></details>";
    h += '<div class="note">' + esc(TB(t, "general")) + "</div>";
    $("card").innerHTML = h;
    var lb = document.querySelector('#laySeg [data-lay="risk"]'); if (lb) lb.textContent = TB(t, "layRisk");   // "Biocontrol potential" for beneficials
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
      h += '<div class="kpi"><div class="v">' + haText(c) + '</div><div class="l">' + esc(L2.spCrop) + " (" + esc(hostName(t.v2.host)) + ')</div><div class="s">' + nf(mAc(c), 2) + " " + esc(L2.mAc) + " · " + P(100 * c / R.total, 1) + " " + esc(L2.spShare) + "</div></div></div>";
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
    mh.textContent = S.mode === "spread" && S.sp.placing ? T("spPlacing") : S.mode === "farm" ? T("fmClickHint") : T("clickHint");
    $("map").style.cursor = (S.mode === "spread" && S.sp.placing) || S.mode === "farm" ? "crosshair" : "";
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
    for (var v = 0; v <= 100; v += 20) s += '<line x1="' + X(v) + '" x2="' + X(v) + '" y1="' + (top - 8) + '" y2="' + (H - 40) + '" stroke="#e3e8e3"/><text x="' + X(v) + '" y="' + (H - 24) + '" font-size="12" fill="#6b766d" text-anchor="middle">' + v + '</text><text x="' + X(v) + '" y="' + (top - 14) + '" font-size="12" fill="#6b766d" text-anchor="middle">' + v + "</text>";
    s += '<text x="' + ((x0 + x1) / 2) + '" y="' + (H - 4) + '" font-size="12" fill="#4a574c" text-anchor="middle">' + esc(L2.cmpAxis) + "</text>";
    rows.forEach(function (r, i) {
      var y = top + i * rh + rh / 2;
      if (r.hdr) { s += '<text x="0" y="' + (y + 5) + '" font-size="13" font-weight="700" fill="#1d2a1f">' + esc(r.hdr) + "</text>"; return; }
      var col = r.group === "pest" ? "#BD0026" : "#006D2C";
      s += '<g class="rowg" data-code="' + r.code + '" tabindex="0" role="button" aria-label="' + esc(tname(r)) + ": " + P(r.pctCur, 1) + " → " + P(r.v2.pctAgz, 1) + '">';
      s += '<rect class="hit" x="0" y="' + (y - rh / 2) + '" width="' + W + '" height="' + rh + '" fill="transparent"/>';
      s += '<text x="10" y="' + (y + 4) + '" font-size="12.5" fill="#1d2a1f">' + esc(tname(r)) + (prConf(r).c === "Low" ? " *" : "") + "</text>";
      s += '<line x1="' + X(r.pctCur) + '" x2="' + X(r.v2.pctAgz) + '" y1="' + y + '" y2="' + y + '" stroke="#9aa59b" stroke-width="2"/>';
      s += '<circle cx="' + X(r.pctCur) + '" cy="' + y + '" r="5" fill="#8C8C8C" stroke="#fff" stroke-width="2"/>';
      s += '<circle cx="' + X(r.v2.pctAgz) + '" cy="' + y + '" r="5" fill="' + col + '" stroke="#fff" stroke-width="2"/></g>';
    });
    $("cmpChart").innerHTML = s + "</svg>";
    $("cmpLegend").innerHTML = '<span><i class="dot" style="background:#8C8C8C"></i>' + esc(L2.cmpClim) + '</span><span><i class="dot" style="background:#BD0026"></i><i class="dot" style="background:#006D2C"></i>' + esc(L2.cmpRisk) + "</span><span>* " + esc(L2.cmpStar) + "</span>";
    Array.prototype.forEach.call(document.querySelectorAll("#cmpChart .rowg"), function (g) {
      var t = byCode[g.getAttribute("data-code")];
      var html = "<b>" + esc(tname(t)) + "</b><br>" + esc(L2.cmpClim) + ": " + P(t.pctCur, 1) + "<br>" + esc(L2.cmpRisk) + ": " + P(t.v2.pctAgz, 1) + "<br>" + esc(L2.cmpFut) + ": " + P(t.v2.pctAgzF, 1) + " / " + P(t.v2.pctAgzH, 1) + "<br>" + esc(L2.thHost) + ": " + nf(thHa(t.v2.hostRisk), 0);
      g.addEventListener("mousemove", function (e) { showTip(e, html); });
      g.addEventListener("mouseleave", function () { tip.hidden = true; });
      var go = function () { tip.hidden = true; S.lay = "risk"; syncSegs(); setTaxon(t.code); selectTab("map"); };
      g.addEventListener("click", go); g.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
    });
    var tb = "<table><thead><tr><th>" + [L2.thInsect, L2.thGroup, L2.thClim, L2.thRisk, L2.thRiskF, L2.thRiskH, L2.thHost, L2.thConf, L2.thPrConf].map(esc).join("</th><th>") + "</th></tr></thead><tbody>";
    D.taxa.forEach(function (t) {
      tb += "<tr><td>" + esc(tname(t)) + " <i>(" + esc(t.sci) + ")</i></td><td>" + esc(t.group === "pest" ? L2.pest : L2.ben) + '</td><td class="n">' + nf(t.pctCur, 1) + '</td><td class="n">' + nf(t.v2.pctAgz, 1) +
        '</td><td class="n">' + nf(t.v2.pctAgzF, 1) + '</td><td class="n">' + nf(t.v2.pctAgzH, 1) + '</td><td class="n">' + nf(thHa(t.v2.hostRisk), 0) + "</td><td>" + esc(L2.confShort[isBen(t) && t.mdl.modelConf ? t.mdl.modelConf : t.conf]) + "</td><td>" + esc(L2.pcShort[prConf(t).c]) + "</td></tr>";
    });
    $("cmpTable").innerHTML = tb + "</tbody></table>";
  }

  /* ---------- evaluation year ---------- */
  function monthOf(code) { var s = I.en.sched; for (var i = 0; i < s.length; i++) if (s[i][0].split(",").indexOf(code) >= 0) return i; return 11; }
  function auto(t, step) {
    var v = t.v2, w = [];
    if (isBen(t)) {   // beneficial map = documented presence x aphid prey (2026-12-09): the climate-model steps do not apply to the map
      var wk = t.ben && t.ben.weak && t.ben.weak.length;
      if (step === "data") return wk ? ["attn", ["benWeak"]] : ["todo", ["none"]];
      if (step === "preds") return ["na", ["benDoc"]];
      if (step === "valid") return wk ? ["attn", ["benDoc", "benWeak"]] : ["prog", ["benDoc"]];
    }
    switch (step) {
      case "data": if (t.conf === "Low") w.push("lowConf"); if (t.prFail) w.push("prFail"); if (t.nNA < 30) w.push("fewNA"); return [w.length ? "attn" : "todo", w.length ? w : ["none"]];
      case "preds": if (t.ver === "pub") return ["attn", ["pubPreds"]]; return t.novelFut >= 5 ? ["attn", ["v7preds", "novel"]] : ["prog", ["v7preds"]];
      case "bio": return v.ddReq ? ["prog", ["ddDone"]] : ["todo", ["ddTodo"]];
      case "host": return ["prog", ["hostDraft"]];
      case "valid": var r9 = t.mdl.r9, f = function (x) { return x === false || x === "False"; };
        if (t.ver === "pub") w.push("pubMap"); if (t.mdl.r6fail) w.push("r6fail"); if (f(r9.A)) w.push("r9A"); if (f(r9.B)) w.push("r9B"); if (f(r9.C)) w.push("r9C");
        if (r9.D != null) w.push(r9.D >= 75 ? "midgeOk" : "midgeFail");
        return w.length && !(w.length === 1 && w[0] === "midgeOk") ? ["attn", w] : ["prog", w.length ? w : ["r9ok"]];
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
    D.taxa.forEach(function (t) { h += "<tr><td>" + esc(tname(t)) + " <i>(" + esc(t.sci) + ")</i></td><td>" + (isBen(t) ? esc(benPreyTxt(t)) : esc(hostName(t.v2.host))) + "</td><td>" + ddText(t) + "</td><td>" + spreadText(t) + "</td><td>" + (t.v2.migrant ? "✓" : "") + "</td></tr>"; });
    $("evParamsT").innerHTML = h + "</tbody></table>";
  }
  function download(name, text, type) { var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([text], { type: type })); a.download = name; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500); }
  $("evCsv").addEventListener("click", function () {
    var ev = loadEv(), q = function (s) { return '"' + String(s).replace(/"/g, '""') + '"'; };
    var rows = [["code", "species_en", "species_fr", "month_2027"].concat(STEPS).concat(["notes"]).join(",")];
    ordered().forEach(function (t) { rows.push([t.code, q(t.en), q(t.fr), I.en.months[monthOf(t.code)]].concat(STEPS.map(function (st) { return eff(ev, t, st); })).concat([q((ev.items[t.code] && ev.items[t.code].notes) || "")]).join(",")); });
    download("IRIS_v7_evaluation_2027.csv", "﻿" + rows.join("\r\n"), "text/csv;charset=utf-8");
  });
  $("evJson").addEventListener("click", function () {
    var ev = loadEv(), out = { tool: "IRIS v7", kind: "evaluation-2027", exported: new Date().toISOString(), statusCodes: Object.keys(I.en.st), steps: STEPS, items: {} };
    D.taxa.forEach(function (t) { var o = {}; STEPS.forEach(function (st) { o[st] = eff(ev, t, st); }); o.notes = (ev.items[t.code] && ev.items[t.code].notes) || ""; out.items[t.code] = o; });
    download("IRIS_v7_evaluation_2027.json", JSON.stringify(out, null, 2), "application/json");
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

  /* ---------- my farm: risk card, crop filter, wheat midge calendar, links, print ---------- */
  var CROPK = ["wheat", "ocer", "canola", "mustard", "pulses", "forage"];
  var CROPMAP = { wheat: ["wheat", "cereals"], ocer: ["cereals"], canola: ["canola"], mustard: ["mustard"], pulses: ["pulses"], forage: ["forage"] };
  var fmLayer = L.layerGroup(), placeIdx = {};
  function fmMsg(m) { $("fmMsg").textContent = m || ""; }
  function provAt(k) { var v = u8(F.prov)[k]; return v >= 1 && v <= 3 ? PRV[v - 1] : null; }
  function pestUsesCrops(t) {
    if (!S.fm.crops.length) return true;
    var hc = M.hosts[t.v2.host].crops;
    return S.fm.crops.some(function (c) { return CROPMAP[c].some(function (x) { return hc.indexOf(x) >= 0; }); });
  }
  function placeLabel(pl) {
    var L2 = I[S.lang], name = S.lang === "fr" && pl[1] ? pl[1] : pl[0], ty = pl[2] >= 0 ? L2.csdType[F.types[pl[2]]] : "";
    return name + (ty ? " – " + ty : "") + ", " + pl[3];
  }
  function muniName(m) { return S.lang === "fr" && m.nf ? m.nf : m.n; }
  function fillPlaces() {
    var dl = $("fmPlaces"), seen = {}, frag = document.createDocumentFragment(); placeIdx = {}; dl.innerHTML = "";
    F.places.forEach(function (pl, i) {
      var lab = placeLabel(pl), key = lab.toLowerCase();
      if (seen[key]) { seen[key]++; lab += " (" + seen[key] + ")"; key = lab.toLowerCase(); } else seen[key] = 1;
      placeIdx[key] = i; var o = document.createElement("option"); o.value = lab; frag.appendChild(o);
    });
    dl.appendChild(frag);
  }
  function findPlace(v) {
    v = String(v).trim();
    var m = v.match(/^(-?\d+(?:\.\d+)?)\s*[,;\s]\s*(-?\d+(?:\.\d+)?)$/);
    if (m) { var ll = { lat: +m[1], lng: +m[2] }; if (cellOf(ll) < 0) return false; setFarmPoint(ll, null, true); return true; }
    var i = placeIdx[v.toLowerCase()]; if (i === undefined) return false;
    var pl = F.places[i];
    if (pl[6] >= 0) setFarmMuni(pl[6]); else setFarmPoint({ lat: pl[4], lng: pl[5] }, i, true);
    return true;
  }
  function setFarmPoint(ll, src, fly) {
    var k = cellOf(ll); if (k < 0) { fmMsg(T("fmBadFind")); return; }
    S.fm.loc = { kind: "pt", lat: ll.lat, lng: ll.lng, k: k, src: src === undefined ? null : src }; fmMsg("");
    drawFarm(fly); renderFarm();
  }
  function setFarmMuni(mi) { S.fm.loc = { kind: "muni", mi: mi }; fmMsg(""); drawFarm(true); renderFarm(); }
  function drawFarm(fly) {
    fmLayer.clearLayers(); var loc0 = S.fm.loc; if (!loc0) return;
    if (loc0.kind === "pt") {
      L.circleMarker([loc0.lat, loc0.lng], { radius: 7, color: "#fff", weight: 2, fillColor: "#111", fillOpacity: 1, interactive: false }).addTo(fmLayer);
      if (fly) map.setView([loc0.lat, loc0.lng], Math.max(map.getZoom(), 7));
    } else {
      var poly = L.polygon(F.munis[loc0.mi].o, { color: "#111", weight: 2.5, fill: false, interactive: false }).addTo(fmLayer);
      if (fly) map.fitBounds(poly.getBounds(), { maxZoom: 9, padding: [30, 30] });
    }
  }
  function codeText(c, t) { var L2 = I[S.lang], r = TB(t, "rsn"); return (c === undefined || c === null || c < 0 || c === 255) ? L2.fmNoData : (r[c] || L2.fmNoData); }
  function twoFut(a, b) { return a === b ? a : fmt(T("fmTwo"), { a: a, b: b }); }   // 2050s text: one value if both emission scenarios agree
  function rowPt(t, k, prov) {
    var L2 = I[S.lang], rc = u8(t.v2.rc)[k], rf = u8(t.v2.rf)[k], rh = u8(t.v2.rh)[k], st = prov ? K.status[t.code][prov] : "", rcl = TB(t, "riskCls");
    var risk = rc >= 1 && rc <= 3, poss = !isBen(t) && !risk && (st === "P" || st === "S") && (rc === 0 || rc === 5);
    var hk = u16(M.hosts[t.v2.host].g)[k] / 10, sh = 100 * hk / (kmx(Math.floor(k / G.w)) * KMY);
    var o = { t: t, lvl: risk ? rc : poss ? 0.5 : 0, cls: risk ? "r" + rc : poss ? "poss" : "none", poss: poss,
      now: risk ? rcl[rc] : poss ? fmt(L2.fmPossible, { inprov: inProv([prov]) }) : codeText(rc, t),
      fut: twoFut(rf >= 1 && rf <= 3 ? rcl[rf] : codeText(rf, t), rh >= 1 && rh <= 3 ? rcl[rh] : codeText(rh, t)),
      host: fmt(L2.fmHost, { host: hostName(t.v2.host), p: nf(sh, sh > 0 && sh < 10 ? 1 : 0), where: L2.fmWhereCell }) };
    o.nowS = poss ? L2.prPoss : o.now; o.futS = o.fut;   // compact forms for the printed table
    return o;
  }
  function rowMuni(t, m) {
    var L2 = I[S.lang], r = m.r[t.code], why = m.why[t.code], st = K.status[t.code][m.p];
    var poss = !isBen(t) && r[0] === 0 && (st === "P" || st === "S") && (why === 0 || why === 5);
    var share = function (pc, ph) { return fmt(TB(t, "fmAtRisk"), { p: pc }) + (ph > 0 ? " (" + fmt(TB(t, "fmHM"), { q: ph }) + ")" : ""); };
    var hs = m.h[t.v2.host];
    var shareS = function (pc, ph) { return fmt(L2.pct, { p: pc }) + (ph > 0 ? " (" + fmt(L2.pct, { p: ph }) + ")" : ""); };
    return { t: t, lvl: r[0] > 0 ? 1 + r[0] / 100 + r[1] / 1e4 : poss ? 0.5 : 0, cls: r[0] > 0 ? "pa" : poss ? "poss" : "none", poss: poss,
      now: r[0] > 0 ? share(r[0], r[1]) : poss ? fmt(L2.fmPossible, { inprov: inProv([m.p]) }) : codeText(why, t),
      fut: twoFut(share(r[2], r[3]), share(r[4], r[5])),
      nowS: r[0] > 0 ? shareS(r[0], r[1]) : poss ? L2.prPoss : codeText(why, t), futS: twoFut(shareS(r[2], r[3]), shareS(r[4], r[5])),
      host: fmt(L2.fmHost, { host: hostName(t.v2.host), p: nf(hs, hs > 0 && hs < 10 ? 1 : 0), where: L2.fmWhereMuni }) };
  }
  function farmInfo() {
    var L2 = I[S.lang], loc0 = S.fm.loc, o = {};
    if (loc0.kind === "pt") {
      var k = loc0.k, md = [];
      o.prov = provAt(k);
      o.title = loc0.src === "mine" ? L2.fmMine : typeof loc0.src === "number" ? placeLabel(F.places[loc0.src]) : fmt(L2.fmPoint, { lat: nf(loc0.lat, 2), lon: nf(-loc0.lng, 2) });
      o.line = loc0.src === "mine" || typeof loc0.src === "number" ? fmt(L2.fmPoint, { lat: nf(loc0.lat, 2), lon: nf(-loc0.lng, 2) }) : "";
      o.note = typeof loc0.src === "number" ? L2.fmTownNote : L2.fmCell;
      o.rows = D.taxa.map(function (t) { return rowPt(t, k, o.prov); });
      ["c", "f", "h"].forEach(function (p) { F.midge[p].forEach(function (g) { md.push(u16(g)[k] || null); }); });
      o.md = md;
    } else {
      var m = F.munis[loc0.mi];
      o.prov = m.p; o.title = muniName(m);
      o.line = fmt(L2.fmMuniLine, { type: L2.csdType[F.types[m.t]], prov: L2.provName[m.p], a: nf(m.a, 0), fz: m.fz });
      o.note = L2.fmMuniNote;
      o.rows = D.taxa.map(function (t) { return rowMuni(t, m); });
      o.md = m.md.map(function (v) { return v || null; });
    }
    return o;
  }
  function dayTxt(d) { return new Date(2025, 0, d).toLocaleDateString(loc(), { day: "numeric", month: "long" }); }
  function midgeHTML(md, compact) {   // compact: printed summary (one source, no reference link)
    var L2 = I[S.lang], h = '<div class="md"><b>' + esc(L2.mdTitle) + "</b>";
    if (!md || !md[0] || !md[1] || !md[2]) return h + '<p class="small">' + esc(L2.mdNA) + "</p></div>";
    h += '<p class="mdd">' + esc(fmt(L2.mdDates, { a: dayTxt(md[0]), b: dayTxt(md[1]), c: dayTxt(md[2]) })) + "</p>";
    if (md[4] && md[1] - md[4] > 0) h += '<p class="small">' + esc(fmt(L2.mdFut, { b: dayTxt(md[4]), d: md[1] - md[4], b2: md[7] ? dayTxt(md[7]) : "–", d2: md[7] ? md[1] - md[7] : "–" })) + "</p>";
    h += '<p class="small">' + esc(L2.mdScout) + '</p><p class="small">' + esc(L2.mdNote) + "</p>";
    h += '<p class="small">' + esc(L2.srcLabel) + (compact ? srcLink(K.midge.src) : [K.midge.src].concat(K.midge.scout).map(srcLink).join("; ") + "; " + refLink(byCode.OWBM.v2.ddSrc)) + "</p></div>";
    return h;
  }
  function rowHTML(r, prov) {
    var L2 = I[S.lang], t = r.t, pc = prConf(t), st = K.status[t.code];
    var h = '<div class="frow f-' + r.cls + (t.code === S.code ? " sel" : "") + '" data-code="' + t.code + '">';
    h += '<div class="fhead"><button type="button" class="fname" data-code="' + t.code + '" title="' + esc(L2.fmShow) + '">' + esc(tname(t)) + "</button>";
    h += '<span class="pill p-' + r.cls + (t.group === "beneficial" ? " ben" : "") + '">' + esc(r.now) + "</span></div>";
    h += '<div class="fsub">' + esc(L2.fmFut) + ": " + esc(r.fut) + " · " + esc(r.host) + (prov ? " · " + esc(statusText(t, prov)) : "") + " · " + esc(L2.pc[pc.c]) + "</div>";
    h += "<details><summary>" + esc(L2.fmMore) + "</summary>";
    if (r.poss) h += '<div class="note warn">' + esc(fmt(L2.fmPossibleX, { inprov: inProv([prov]) })) + "</div>";
    if (st[S.lang]) h += '<p class="small">' + esc(st[S.lang]) + "</p>";
    if (st.src.length) h += '<p class="small">' + esc(L2.srcLabel) + st.src.map(srcLink).join("; ") + "</p>";
    h += '<p class="small"><b>' + esc(L2.pc[pc.c]) + "</b>: " + esc(pcWhyAll(t, pc)) + "</p>";
    if (L2.caveat[t.code]) h += '<p class="small">' + esc(L2.caveat[t.code]) + "</p>";
    h += '<div class="small"><b>' + esc(L2.hLinks) + "</b>" + linksHTML(t) + "</div>" + reportHTML(t) + "</details></div>";
    return h;
  }
  function sortRows(a, b) { return b.lvl - a.lvl || tname(a.t).localeCompare(tname(b.t), S.lang); }
  function glanceHTML(o, pests) {   // counts by class, what to check first, how many of these maps are low confidence
    var G2 = I[S.lang].gl, muni = S.fm.loc.kind === "muni", n = { hi: 0, mo: 0, lo: 0, no: 0 }, top = [], poss = 0, low = 0;
    pests.forEach(function (r) {
      if (prConf(r.t).c === "Low" || r.t.conf === "Low") low++;
      if (r.poss) poss++;
      if (muni) { if (r.lvl >= 1.5) { n.hi++; top.push(tname(r.t)); } else if (r.lvl >= 1) { n.mo++; top.push(tname(r.t)); } else n.no++; }
      else { if (r.lvl === 3) n.hi++; else if (r.lvl === 2) n.mo++; else if (r.lvl === 1) n.lo++; else n.no++; if (r.lvl >= 2) top.push(tname(r.t)); }
    });
    var cell = function (c, v, l) { return '<div class="gc ' + c + '"><b>' + nf(v, 0) + "</b><span>" + esc(l) + "</span></div>"; }, list = top.slice(0, 3).join(", ");
    var h = '<div class="glance' + (muni ? " g3" : "") + '"><h3>' + esc(G2.glance) + '</h3><div class="gcs">' + (muni ? cell("g-pa", n.hi, G2.half) + cell("g-pa2", n.mo, G2.part) : cell("g-r3", n.hi, G2.high) + cell("g-r2", n.mo, G2.mod) + cell("g-r1", n.lo, G2.low)) + cell("g-no", n.no, G2.none) + "</div>";
    h += "<p><b>" + esc(top.length ? fmt(G2.check, { list: top.length > 3 ? fmt(G2.more, { list: list, n: top.length - 3 }) : list }) : muni ? G2.noneTopM : G2.noneTop) + "</b>" + (poss ? " " + esc(fmt(G2.poss, { n: poss })) : "") + "</p>";
    return h + '<p class="small">' + (low ? esc(fmt(G2.conf, { n: low, m: pests.length })) + " " : "") + esc(G2.scout) + "</p></div>";
  }
  function renderFarm() {
    var L2 = I[S.lang], h = "";
    if (!S.fm.loc) { $("fmBody").innerHTML = '<div class="note">' + esc(L2.fmNoLoc) + "</div>"; return; }
    var o = farmInfo();
    h += '<div class="fmhead"><h3>' + esc(o.title) + "</h3>" + (o.line ? '<p class="small">' + esc(o.line) + "</p>" : "") + '<p class="small">' + esc(o.note) + "</p></div>";
    if (!o.prov) h += '<div class="note warn">' + esc(L2.fmOutside) + "</div>";
    h += '<div class="btnrow"><button type="button" class="pri fm" id="fmPrintBtn">' + esc(L2.fmPrint) + '</button><button type="button" class="sec fm" id="fmClearBtn">' + esc(L2.fmClear) + "</button></div>";
    var pests = o.rows.filter(function (r) { return r.t.group === "pest" && pestUsesCrops(r.t); }).sort(sortRows);
    var bens = o.rows.filter(function (r) { return r.t.group === "beneficial"; }).sort(sortRows);
    if (o.prov && pests.length) h += glanceHTML(o, pests);
    h += '<h3 class="fsec">' + esc(S.fm.crops.length ? L2.fmPests : L2.fmPestsAll) + "</h3>";
    h += pests.length ? pests.map(function (r) { return rowHTML(r, o.prov); }).join("") : '<p class="small">' + esc(L2.fmNone) + "</p>";
    if (pestUsesCrops(byCode.OWBM)) h += midgeHTML(o.md);
    h += '<h3 class="fsec">' + esc(L2.fmBens) + "</h3>" + bens.map(function (r) { return rowHTML(r, o.prov); }).join("");
    if (o.prov) h += '<p class="small">' + esc(L2.provLink) + srcLink(K.provSrc[o.prov]) + "</p>";
    h += '<p class="small">' + esc(L2.general) + "</p>";
    $("fmBody").innerHTML = h;
    Array.prototype.forEach.call(document.querySelectorAll("#fmBody .fname"), function (b) { b.addEventListener("click", function () { setTaxon(b.getAttribute("data-code")); }); });
    $("fmPrintBtn").addEventListener("click", printFarm);
    $("fmClearBtn").addEventListener("click", function () { S.fm.loc = null; fmLayer.clearLayers(); $("fmSearch").value = ""; fmMsg(""); renderFarm(); });
  }
  function renderCrops() {
    var L2 = I[S.lang], h = "";
    CROPK.forEach(function (c) { h += '<label class="chk"><input type="checkbox" value="' + c + '"' + (S.fm.crops.indexOf(c) >= 0 ? " checked" : "") + "> <span>" + esc(L2.crops[c]) + "</span></label>"; });
    $("fmCrops").innerHTML = h;
    Array.prototype.forEach.call(document.querySelectorAll("#fmCrops input"), function (cb) {
      cb.addEventListener("change", function () { S.fm.crops = CROPK.filter(function (c) { var x = document.querySelector('#fmCrops input[value="' + c + '"]'); return x && x.checked; }); renderFarm(); }); });
  }
  // one-page printed summary: one table row per insect, compact wheat-midge box, provincial links
  function printFarm() {
    if (!S.fm.loc) return;
    var L2 = I[S.lang], pr = $("printReport"), o = farmInfo(), TH = L2.prTh;
    var crops = S.fm.crops.length ? S.fm.crops.map(function (c) { return L2.crops[c]; }).join(", ") : L2.prAll;
    var today = new Date().toLocaleDateString(loc(), { year: "numeric", month: "long", day: "numeric" });
    var pests = o.rows.filter(function (r) { return r.t.group === "pest" && pestUsesCrops(r.t); }).sort(sortRows);
    var bens = o.rows.filter(function (r) { return r.t.group === "beneficial"; }).sort(sortRows);
    function table(title, rows) {
      var h = "<h3>" + esc(title) + "</h3>";
      if (!rows.length) return h + '<p class="small">' + esc(L2.fmNone) + "</p>";
      h += '<table class="pr"><thead><tr><th>' + esc(TH.insect) + "</th><th>" + esc(TH.now) + "</th><th>" + esc(TH.fut) + "</th><th>" +
        esc(o.prov ? fmt(TH.status, { inprov: inProv([o.prov]) }) : TH.statusX) + "</th><th>" + esc(TH.conf) + "</th></tr></thead><tbody>";
      rows.forEach(function (r) {
        h += '<tr class="f-' + r.cls + '" data-code="' + r.t.code + '"><td>' + esc(tname(r.t)) + '</td><td><span class="pill p-' + r.cls + '">' + esc(r.nowS) + "</span></td><td>" +
          esc(r.futS) + "</td><td>" + esc(o.prov ? L2.knownS[K.status[r.t.code][o.prov] || "X"] : "–") + "</td><td>" + esc(L2.pcShort[prConf(r.t).c]) + "</td></tr>";
      });
      return h + "</tbody></table>";
    }
    var h = "<h1>" + esc(L2.prTitle) + '</h1><p class="small">' + esc(fmt(L2.prMade, { d: today })) + " " + esc(fmt(L2.prCrops, { c: crops })) + "</p>";
    h += "<h2>" + esc(o.title) + "</h2>" + (o.line ? '<p class="small">' + esc(o.line) + "</p>" : "") + '<p class="small">' + esc(o.note) +
      (S.fm.loc.kind === "muni" ? " " + esc(L2.prMuniKey) : "") + "</p>";
    if (!o.prov) h += '<p class="small"><b>' + esc(L2.fmOutside) + "</b></p>";
    h += table(S.fm.crops.length ? L2.fmPests : L2.fmPestsAll, pests);
    if (pestUsesCrops(byCode.OWBM)) h += midgeHTML(o.md, true);
    h += table(L2.fmBens, bens);
    if (pests.concat(bens).some(function (r) { return r.poss; })) h += '<p class="small">' + esc(fmt(L2.prPossKey, { inprov: inProv([o.prov]) })) + "</p>";
    h += '<p class="small">' + (o.prov ? esc(L2.provLink) + srcLink(K.provSrc[o.prov]) + " · " : "") + srcLink("ppmn") + "</p>";
    h += '<p class="small">' + esc(L2.prMore) + " " + esc(L2.prCaveat) + "</p>";
    h += '<p class="small">' + esc(L2.footer) + "</p>";
    pr.innerHTML = h;
    if (!window.__noPrint) window.print();
  }
  window.addEventListener("afterprint", function () { $("printReport").innerHTML = ""; });
  $("fmSearch").addEventListener("input", function () { var v = this.value.trim().toLowerCase(); if (placeIdx[v] !== undefined) findPlace(this.value); });
  $("fmSearch").addEventListener("change", function () { var v = this.value.trim(); if (!v) return; if (!findPlace(v)) fmMsg(T("fmBadFind")); });
  $("fmSearch").addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); var v = this.value.trim(); if (v && !findPlace(v)) fmMsg(T("fmBadFind")); } });
  $("fmGeo").addEventListener("click", function () {
    if (!navigator.geolocation) { fmMsg(T("fmGeoErr")); return; }
    fmMsg(T("fmGeoBusy"));
    navigator.geolocation.getCurrentPosition(function (p) { setFarmPoint({ lat: p.coords.latitude, lng: p.coords.longitude }, "mine", true); },
      function () { fmMsg(T("fmGeoErr")); }, { enableHighAccuracy: false, timeout: 15000, maximumAge: 600000 });
  });

  /* ---------- tabs, language ---------- */
  var TABS = ["map", "farm", "spread", "compare", "eval", "about", "surveys"];
  function selectTab(name) {
    TABS.forEach(function (n) { $("tab-" + n).setAttribute("aria-selected", n === name); });
    var tabs = $("tab-" + name).parentNode; tabs.scrollLeft = $("tab-" + name).offsetLeft - tabs.offsetLeft - 16;
    var view = name === "spread" || name === "farm" ? "map" : name;
    ["map", "compare", "eval", "about", "surveys"].forEach(function (n) { $("view-" + n).hidden = n !== view; });
    $("view-map").setAttribute("aria-labelledby", "tab-" + (name === "spread" || name === "farm" ? name : "map"));
    if (view === "map") {
      var m = name === "spread" || name === "farm" ? name : "map";
      if (m !== S.mode) {
        S.mode = m; S.sp.placing = m === "spread" && !S.sp.pt;
        $("mapCtl").hidden = m !== "map"; $("spreadCtl").hidden = m !== "spread"; $("farmCtl").hidden = m !== "farm";
        if (m === "farm") fmLayer.addTo(map); else map.removeLayer(fmLayer);
        drawLayers(); runSpread(); renderSpread(); renderFarm(); syncPlacing();
      }
      setTimeout(function () { map.invalidateSize(); }, 0);
    }
    if (name === "eval") renderEval();
    if (name === "surveys" && window.IRIS_SURVEYS) window.IRIS_SURVEYS.show();
    if (location.hash !== "#v-" + name) history.replaceState(null, "", location.search + "#v-" + name);
  }
  TABS.forEach(function (n) { $("tab-" + n).addEventListener("click", function () { selectTab(n); }); });
  function applyLang() {
    document.documentElement.lang = S.lang;
    Array.prototype.forEach.call(document.querySelectorAll("[data-i18n]"), function (el) { var v = T(el.getAttribute("data-i18n")); if (typeof v === "string") el.textContent = v; });
    $("langBtn").textContent = S.lang === "fr" ? "English" : "Français"; $("langBtn").lang = S.lang === "fr" ? "en" : "fr";
    document.title = S.lang === "fr" ? "IRIS v7 – Risque d’établissement, propagation, cultures touchées et enquêtes (prototype)" : "IRIS v7 – Insect establishment risk, spread, crop impact and surveys (prototype)";
    $("aboutBody").innerHTML = T("about"); predTables(); $("footer").textContent = T("footer"); $("footContacts").innerHTML = T("contacts");
    if (window.IRIS_SURVEYS) window.IRIS_SURVEYS.setLang(S.lang);
    var rl = "<ul>"; Object.keys(M.refs).forEach(function (k) { var r = M.refs[k]; rl += '<li>' + esc(r.txt) + ' <a href="' + esc(r.url) + '" target="_blank" rel="noopener">' + esc(r.url) + "</a></li>"; });
    $("refList").innerHTML = rl + "</ul>";
    $("fmSearch").placeholder = T("fmFindPh");
    fillSelect(); fillPlaces(); renderCrops(); renderCard(); renderCompare(); renderSpread(); renderFarm(); legend.update(); syncPlacing();
    if (!$("view-eval").hidden) renderEval();
  }
  $("langBtn").addEventListener("click", function () { S.lang = S.lang === "fr" ? "en" : "fr"; syncURL(); applyLang(); });

  syncSegs(); syncChecks(); applyLang(); drawLayers();
  var h0 = location.hash.replace("#", "").replace("v-", ""); selectTab(TABS.indexOf(h0) >= 0 ? h0 : "map");
  window.IRIS_APP = { state: S, byCode: byCode, u16: u16, u8: u8, impArr: impArr, dijkstra: dijkstra, placePoint: placePoint, selectTab: selectTab, setTaxon: setTaxon,
    prConf: prConf, findPlace: findPlace, setFarmPoint: setFarmPoint, setFarmMuni: setFarmMuni, printFarm: printFarm, provAt: provAt, cellOf: cellOf };
})();
