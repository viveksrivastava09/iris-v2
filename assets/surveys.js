/* IRIS v6 (unchanged from v5) – Surveys: IRIS field survey and Midgebusters trap survey (forms and results), English and French.
 * Forms replicate the Survey123 XLSForm "IRIS Field Survey v3" and the Midgebusters 2026 MASTER sheet (trap-registration and count tabs).
 * Submissions go to a Google Apps Script web app (assets/survey_config.js; backend in SDM_v5/backend). Public results are
 * aggregate only: counts per category, per week and per 50 km hexagon. No names, e-mails, notes, site names or coordinates. */
(function () {
  "use strict";
  var CFG = window.IRIS_SURVEY_CONFIG || { iris: {}, mb: {} }, MID = window.MIDGE, I26 = window.IRIS_SURVEY_2026, Lf = window.L;
  var lang = "en", qs = new URLSearchParams(location.search);
  var PAGES = ["iris", "irisres", "mb", "mbres"];
  var SV = { page: PAGES.indexOf(qs.get("sv")) >= 0 ? qs.get("sv") : "iris", rendered: null, irisSrc: "2026", irisPest: "all", mbSrc: "2026", mbForm: "site", mbWeek: null, maps: [] };
  var VERSION = "5.0";
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s === undefined || s === null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var fmt = function (s, o) { return String(s).replace(/\{(\w+)\}/g, function (m, k) { return o[k] !== undefined ? o[k] : m; }); };
  var loc = function () { return lang === "fr" ? "fr-CA" : "en-CA"; };
  var nf = function (x, d) { return Number(x).toLocaleString(loc(), { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 }); };
  var L = function (o) { return o ? (lang === "fr" ? o.fr : o.en) : ""; };
  var T = function (k) { return TX[lang][k]; };
  function dlong(s) { return s ? new Date(s + "T12:00:00").toLocaleDateString(loc(), { year: "numeric", month: "long", day: "numeric" }) : "–"; }
  function dshort(s) { return s ? new Date(s + "T12:00:00").toLocaleDateString(loc(), { month: "long", day: "numeric" }) : "–"; }
  function weekOf(s) { return fmt(T("weekOf"), { d: dshort(s) }); }
  function todayISO() { var d = new Date(); return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  function endpoint(form) { var c = CFG[form === "iris" ? "iris" : "mb"] || {}; return typeof c.endpoint === "string" && /^https:\/\//.test(c.endpoint) ? c.endpoint : ""; }

  /* ------------------------------------------------------------------ 50 km hexagons (same grid as the Midgebusters 2026 maps) */
  var HX = (function () {
    var R = 6371.0072, d2r = Math.PI / 180, p1 = 50 * d2r, p2 = 70 * d2r, p0 = 40 * d2r, l0 = -96 * d2r;
    var n = (Math.sin(p1) + Math.sin(p2)) / 2, C = Math.cos(p1) * Math.cos(p1) + 2 * n * Math.sin(p1), rho0 = R * Math.sqrt(C - 2 * n * Math.sin(p0)) / n, size = 50 / Math.sqrt(3);
    function inv(x, y) { var rho = Math.sqrt(x * x + (rho0 - y) * (rho0 - y)), th = Math.atan2(x, rho0 - y); return [Math.asin((C - Math.pow(rho * n / R, 2)) / (2 * n)) / d2r, (l0 + th / n) / d2r]; }
    function qr(id) { return [parseInt(id.substr(1, 4), 10), parseInt(id.substr(5, 4), 10)]; }
    function poly(id) { var q = qr(id), cx = size * Math.sqrt(3) * (q[0] + q[1] / 2), cy = size * 1.5 * q[1], p = [];
      for (var i = 0; i < 7; i++) { var a = (60 * i - 30) * d2r; p.push(inv(cx + size * Math.cos(a), cy + size * Math.sin(a))); } return p; }
    function center(id) { var q = qr(id); return inv(size * Math.sqrt(3) * (q[0] + q[1] / 2), size * 1.5 * q[1]); }
    function rint(v) { var f = Math.floor(v), d = v - f; if (d > 0.5) return f + 1; if (d < 0.5) return f; return f % 2 === 0 ? f : f + 1; }
    function sg(v) { var a = Math.abs(v); return (v < 0 ? "-" : "+") + (a < 10 ? "00" : a < 100 ? "0" : "") + a; }
    function id(lon, lat) {
      var rho = R * Math.sqrt(C - 2 * n * Math.sin(lat * d2r)) / n, th = n * (lon * d2r - l0), x = rho * Math.sin(th), y = rho0 - rho * Math.cos(th);
      var xf = (Math.sqrt(3) / 3 * x - y / 3) / size, zf = (2 / 3 * y) / size, yf = -xf - zf, rx = rint(xf), ry = rint(yf), rz = rint(zf);
      var dx = Math.abs(rx - xf), dy = Math.abs(ry - yf), dz = Math.abs(rz - zf);
      if (dx > dy && dx > dz) rx = -ry - rz; else if (!(dy > dz)) rz = -rx - ry;
      return "H" + sg(rx) + sg(rz);
    }
    return { poly: poly, center: center, id: id };
  })();

  /* ------------------------------------------------------------------ text */
  var TX = {
    en: {
      title: "Surveys", lede: "Report what you see in your fields, and follow the results. Two surveys run on this site: the IRIS field survey of crop pests and beneficial insects, and the Midgebusters wheat midge pheromone-trap network.",
      nav: { iris: "IRIS field survey", irisres: "IRIS results", mb: "Midgebusters trap survey", mbres: "Midgebusters results" },
      contact: 'Questions about the surveys? Contact the principal investigator, Dr. Tyler Wist, Agriculture and Agri-Food Canada, Saskatoon: <a href="mailto:Tyler.Wist@agr.gc.ca">Tyler.Wist@agr.gc.ca</a> · <a href="tel:+13062512592">306-251-2592</a>.',
      closedIris: "Online submissions are not open yet. You can fill in the form to preview it, but it cannot be sent. Until it opens, please report through the IRIS Survey123 app: ",
      closedMb: "Online submissions are not open yet. You can fill in the forms to preview them, but they cannot be sent. Until they open, keep sending your trap information and counts to Dr. Tyler Wist as before.",
      openNote: "Your answers go to the IRIS team at Agriculture and Agri-Food Canada, Saskatoon, and are kept in a private project spreadsheet. Public maps show 50 km hexagons only.",
      req: "required", opt: "optional", reqKey: "Questions marked * are required.",
      send: "Send report", sendMb: "Send", sending: "Sending…", closedBtn: "Submissions not open yet",
      sent: "Thank you! Your report was received. Reference: {id}.", sentMb: "Thank you! Received. Reference: {id}.",
      fail: "Your report could not be sent ({e}). Check your connection and try again; your answers are still in the form.",
      fixErr: "Please check {n} question(s):", errReq: "This question is required.", errNum: "Enter a number from {a} to {b}.", errInt: "Enter a whole number of {a} or more.",
      errEmail: "Enter a valid e-mail address.", errDate: "Enter a date.", errGeo: "Set the location: use your location, click the map, or type the coordinates.",
      another: "Report another pest at the same place", newRep: "Start a new report", newMb: "Enter another",
      geoUse: "Use my location", geoBusy: "Finding your location…", geoErr: "Your location could not be found. Click the map or type the coordinates.",
      geoSet: "Location set: {lat}, {lon}", geoAcc: " (± {a} m)", geoClick: "Or click the map to place the point.", lat: "Latitude", lon: "Longitude",
      photoPick: "Choose or take a photo", photoReady: "Photo ready ({kb} KB)", photoRm: "Remove photo", photoErr: "This file could not be read as a photo.",
      remember: "Remember this site name on this device", select: "Select…",
      mbSite: "Register a trap", mbCount: "Enter a trap count",
      mbSiteIntro: "Register each trap once, at the start of the season. To correct or add details later (for example, refuge results after harvest), send the form again with the same site name; the latest entry is used.",
      mbCountIntro: "Enter each check of your sticky card. Use exactly the same site name you used when you registered the trap.",
      mbHow: "How to run your trap",
      mbHowList: ["Set the pheromone trap in your wheat field on the start date you are given (in 2026 it was June 22) and keep it running until the end of July.",
        "Check the sticky card every Monday and Thursday (about ten counts). Wheat midge fly at dawn and dusk, so check during the day. Check every day if you can.",
        "Record only the midge caught since your last check, not a running total, with the date and the crop stage.",
        "Change the card when needed, or every time you have caught midge, and move the pheromone lure to the middle of the new card.",
        "When midge are on the trap and the crop is at Zadoks 50 or later, scout on calm, warm evenings (8:30 pm or later): count female midge on heads in several places and enter the averages per 5 and per 10 heads.",
        "When you first catch midge, put up the yellow sticky card for a week to catch the parasitoids of wheat midge.",
        "When trapping ends, collect about 200 wheat heads around the trap in the first paper bag provided; at harvest, collect another 200 in the second bag. Label both bags and send them, with all trapping material, to Dr. Tyler Wist’s lab.",
        "Share photos of your sticky cards with #midgebusters. Ask Tyler to join the participants’ WhatsApp group: the photos help train computers to count midge."],
      mbVideos: "Setup videos: ", vid1: "trap setup (YouTube)", vid2: "yellow sticky card (YouTube)",
      privIris: "Your name and e-mail are optional and are used only to contact you about your report. Exact locations are never shown publicly.",
      privMb: "Operator names, e-mail addresses, site names and trap locations are kept private by the IRIS team. Public maps show 50 km hexagons only.",
      // results
      src2026Iris: "2026 · Survey123 app", srcLive: "{y} · web survey (live)", srcLiveOff: "Live web-survey results will appear here once online submissions open.",
      src2026Mb: "2026 · final data", loading: "Loading live results…", loadErr: "Live results could not be loaded ({e}).", none: "No reports yet for {y}.",
      irisResTitle: "IRIS field survey: results", irisResLede: "Reports of crop pests and beneficial insects sent by growers and agronomists, grouped into 50 km hexagons so that no field can be identified.",
      kReports: "reports", kDates: "first and last report", kHex: "50 km hexagons with reports", kBen: "reports that saw beneficial insects",
      mapIris: "Where reports came from", allPests: "All pests", pestSel: "Pest",
      hexTipIris: "{n} report(s) in this 50 km hexagon", legIris: "Reports per hexagon",
      chPest: "Reports by pest", chCrop: "Reports by crop", chBen: "Beneficial insects seen (a report can list several)", chMonth: "Reports by month",
      showTable: "Show as a table", thCat: "Category", thN: "Reports", download: "Download summary (CSV)",
      irisCave2026: "The 2026 reports were sent through the IRIS Survey123 app between {a} and {b}. They have not been verified (photos not yet checked) and may include test entries. Counts show where people reported; they do not show where pests are absent. Summary taken on December 7, 2026; the province field is not used because it was not recorded reliably.",
      irisCaveLive: "Live reports from this website for {y}. They have not been verified and may include test entries. Counts show where people reported; they do not show where pests are absent.",
      mbResTitle: "Midgebusters: wheat midge pheromone-trap results",
      mbResLede: "The Midgebusters pheromone-trapping network gives farmers and agronomists a tool to follow the distribution and emergence of wheat midge, <i>Sitodiplosis mosellana</i>, and to guide scouting. It also watches for wheat midge populations that have overcome the resistance conferred by the <i>Sm1</i> gene.",
      mbGlance: "In 2026, {t} Midgebusters pheromone traps across Saskatchewan, Alberta and Manitoba were checked {c} times between {a} and {b}. Together they caught {m} wheat midge.",
      kTraps: "traps", kChecks: "trap checks", kMidge: "wheat midge caught", kPeriod: "trapping period",
      mapSeason: "Where wheat midge were caught: average per trap over the season", mapWeek: "When wheat midge were flying: average per trap, week by week",
      legSeason: "Midge per trap, season", legWeek: "Midge per trap, week", legNoCheck: "No trap checked that week", legZero: "0",
      hexTipMb: "<b>{n} trap(s)</b><br>Average per trap: {m}<br>First capture: {f}", hexTipPeak: "<br>Peak week: {p}", hexTipWk: "<b>{w}</b><br>{r} of {n} trap(s) checked<br>Average per trap: {m}", hexTipWkNo: "<b>{w}</b><br>No trap checked",
      weekSl: "Week", chNet: "Average wheat midge per trap, by week (all traps checked that week)", chStage: "Share of the catch by crop stage (Zadoks)",
      thWeek: "Week", thTraps: "Traps checked", thMean: "Average per trap", thTotal: "Midge caught", thZ: "Median crop stage (Zadoks)", thStage: "Crop stage", thShare: "Share of catch", thHexes: "Hexagon centre",
      stages: { pre: "Before heading (Zadoks below 50)", heading: "Heading (Zadoks 50–59)", flowering: "Flowering (Zadoks 60–69)", milk: "Milk (Zadoks 70–79)", dough: "Dough and later (Zadoks 80+)" },
      mbAbout: "About these maps", mbAboutList: ["To protect grower privacy, trap locations are grouped into 50 km hexagons. Each value is the average catch per trap in that hexagon. Farm names and field locations are not shown.",
        "Pheromone traps attract male wheat midge. Catches show where and when midge were flying. They do not measure crop damage.",
        "Each catch is counted in the week the trap was checked, so it may include midge caught late in the previous week.",
        "At about half of the traps, midge were already present at the first check, so emergence there may have begun before the traps were set."],
      mbCredit: "Data: Midgebusters pheromone-trapping network, 2026 (AAFC Saskatoon). Thank you to the growers, agronomists, retailers and researchers who set and checked traps.",
      mbLiveNote: "Live counts from this website for {y}: {u} count(s) could not be matched to a registered trap and are not mapped. Counts have not been checked.",
      weekOf: "Week of {d}", months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
    },
    fr: {
      title: "Enquêtes", lede: "Signalez ce que vous observez dans vos champs et suivez les résultats. Deux enquêtes se déroulent sur ce site : l’enquête de terrain IRIS sur les insectes ravageurs et les insectes utiles, et le réseau de pièges à phéromones Midgebusters pour la cécidomyie du blé.",
      nav: { iris: "Enquête de terrain IRIS", irisres: "Résultats IRIS", mb: "Enquête Midgebusters", mbres: "Résultats Midgebusters" },
      contact: 'Des questions sur les enquêtes? Communiquez avec le chercheur principal, M. Tyler Wist, Agriculture et Agroalimentaire Canada, Saskatoon : <a href="mailto:Tyler.Wist@agr.gc.ca">Tyler.Wist@agr.gc.ca</a> · <a href="tel:+13062512592">306-251-2592</a>.',
      closedIris: "Les soumissions en ligne ne sont pas encore ouvertes. Vous pouvez remplir le formulaire pour l’essayer, mais il ne peut pas être envoyé. D’ici là, veuillez utiliser l’application Survey123 d’IRIS : ",
      closedMb: "Les soumissions en ligne ne sont pas encore ouvertes. Vous pouvez remplir les formulaires pour les essayer, mais ils ne peuvent pas être envoyés. D’ici là, continuez d’envoyer les renseignements sur vos pièges et vos dénombrements à M. Tyler Wist comme auparavant.",
      openNote: "Vos réponses sont transmises à l’équipe IRIS d’Agriculture et Agroalimentaire Canada, à Saskatoon, et conservées dans un tableur de projet privé. Les cartes publiques n’affichent que des hexagones de 50 km.",
      req: "obligatoire", opt: "facultatif", reqKey: "Les questions marquées d’un * sont obligatoires.",
      send: "Envoyer le rapport", sendMb: "Envoyer", sending: "Envoi en cours…", closedBtn: "Soumissions pas encore ouvertes",
      sent: "Merci! Votre rapport a été reçu. Référence : {id}.", sentMb: "Merci! Reçu. Référence : {id}.",
      fail: "Votre rapport n’a pas pu être envoyé ({e}). Vérifiez votre connexion et réessayez; vos réponses sont toujours dans le formulaire.",
      fixErr: "Veuillez vérifier {n} question(s) :", errReq: "Cette question est obligatoire.", errNum: "Entrez un nombre de {a} à {b}.", errInt: "Entrez un nombre entier égal ou supérieur à {a}.",
      errEmail: "Entrez une adresse courriel valide.", errDate: "Entrez une date.", errGeo: "Indiquez l’emplacement : utilisez votre position, cliquez sur la carte ou entrez les coordonnées.",
      another: "Signaler un autre ravageur au même endroit", newRep: "Commencer un nouveau rapport", newMb: "En saisir un autre",
      geoUse: "Utiliser ma position", geoBusy: "Recherche de votre position…", geoErr: "Votre position n’a pas pu être trouvée. Cliquez sur la carte ou entrez les coordonnées.",
      geoSet: "Emplacement indiqué : {lat}, {lon}", geoAcc: " (± {a} m)", geoClick: "Ou cliquez sur la carte pour placer le point.", lat: "Latitude", lon: "Longitude",
      photoPick: "Choisir ou prendre une photo", photoReady: "Photo prête ({kb} Ko)", photoRm: "Retirer la photo", photoErr: "Ce fichier n’a pas pu être lu comme une photo.",
      remember: "Mémoriser ce nom de site sur cet appareil", select: "Sélectionner…",
      mbSite: "Inscrire un piège", mbCount: "Saisir un relevé",
      mbSiteIntro: "Inscrivez chaque piège une seule fois, au début de la saison. Pour corriger ou ajouter des renseignements plus tard (par exemple, les résultats sur le refuge après la récolte), envoyez de nouveau le formulaire avec le même nom de site; la dernière saisie est utilisée.",
      mbCountIntro: "Saisissez chaque relevé de votre carte collante. Utilisez exactement le même nom de site que lors de l’inscription du piège.",
      mbHow: "Comment utiliser votre piège",
      mbHowList: ["Installez le piège à phéromones dans votre champ de blé à la date de début indiquée (en 2026, le 22 juin) et laissez-le en place jusqu’à la fin de juillet.",
        "Relevez la carte collante tous les lundis et jeudis (une dizaine de relevés). La cécidomyie du blé vole à l’aube et au crépuscule; faites donc vos relevés pendant la journée. Relevez-la tous les jours si possible.",
        "Notez seulement les cécidomyies capturées depuis le dernier relevé, et non un total cumulatif, avec la date et le stade de la culture.",
        "Changez la carte au besoin, ou chaque fois que vous avez capturé des cécidomyies, et déplacez l’appât à phéromones au centre de la nouvelle carte.",
        "Lorsque des cécidomyies sont sur le piège et que la culture est au stade Zadoks 50 ou plus, dépistez par une soirée calme et chaude (à 20 h 30 ou plus tard) : comptez les cécidomyies femelles sur les épis à plusieurs endroits et entrez les moyennes par 5 et par 10 épis.",
        "Dès vos premières captures, installez la carte collante jaune pendant une semaine pour capturer les parasitoïdes de la cécidomyie du blé.",
        "À la fin du piégeage, prélevez environ 200 épis autour du piège dans le premier sac de papier fourni; à la récolte, prélevez-en 200 autres dans le deuxième sac. Étiquetez les deux sacs et envoyez-les, avec tout le matériel de piégeage, au laboratoire de M. Tyler Wist.",
        "Partagez des photos de vos cartes collantes avec #midgebusters. Demandez à Tyler de joindre le groupe WhatsApp des participants : les photos aident à entraîner des ordinateurs à compter les cécidomyies."],
      mbVideos: "Vidéos d’installation : ", vid1: "installation du piège (YouTube, en anglais)", vid2: "carte collante jaune (YouTube, en anglais)",
      privIris: "Votre nom et votre courriel sont facultatifs et servent seulement à vous joindre au sujet de votre rapport. Les emplacements exacts ne sont jamais affichés publiquement.",
      privMb: "Les noms des opérateurs, les adresses courriel, les noms de site et l’emplacement des pièges sont gardés confidentiels par l’équipe IRIS. Les cartes publiques n’affichent que des hexagones de 50 km.",
      src2026Iris: "2026 · application Survey123", srcLive: "{y} · enquête Web (en direct)", srcLiveOff: "Les résultats en direct de l’enquête Web s’afficheront ici dès l’ouverture des soumissions en ligne.",
      src2026Mb: "2026 · données finales", loading: "Chargement des résultats en direct…", loadErr: "Les résultats en direct n’ont pas pu être chargés ({e}).", none: "Aucun rapport pour l’instant en {y}.",
      irisResTitle: "Enquête de terrain IRIS : résultats", irisResLede: "Rapports sur les insectes ravageurs et les insectes utiles envoyés par des producteurs et des agronomes, regroupés en hexagones de 50 km pour qu’aucun champ ne puisse être identifié.",
      kReports: "rapports", kDates: "premier et dernier rapport", kHex: "hexagones de 50 km avec des rapports", kBen: "rapports signalant des insectes utiles",
      mapIris: "Provenance des rapports", allPests: "Tous les ravageurs", pestSel: "Ravageur",
      hexTipIris: "{n} rapport(s) dans cet hexagone de 50 km", legIris: "Rapports par hexagone",
      chPest: "Rapports par ravageur", chCrop: "Rapports par culture", chBen: "Insectes utiles observés (un rapport peut en signaler plusieurs)", chMonth: "Rapports par mois",
      showTable: "Afficher sous forme de tableau", thCat: "Catégorie", thN: "Rapports", download: "Télécharger le sommaire (CSV)",
      irisCave2026: "Les rapports de 2026 ont été envoyés au moyen de l’application Survey123 d’IRIS entre le {a} et le {b}. Ils n’ont pas été vérifiés (photos non encore examinées) et peuvent comprendre des saisies d’essai. Les dénombrements montrent où des personnes ont fait un rapport; ils ne montrent pas où les ravageurs sont absents. Sommaire établi le 7 décembre 2026; le champ de la province n’est pas utilisé parce qu’il n’a pas été enregistré de façon fiable.",
      irisCaveLive: "Rapports en direct de ce site Web pour {y}. Ils n’ont pas été vérifiés et peuvent comprendre des saisies d’essai. Les dénombrements montrent où des personnes ont fait un rapport; ils ne montrent pas où les ravageurs sont absents.",
      mbResTitle: "Midgebusters : résultats des pièges à phéromones pour la cécidomyie du blé",
      mbResLede: "Le réseau de piégeage à phéromones Midgebusters fournit aux producteurs et aux agronomes un outil pour suivre la répartition et l’émergence de la cécidomyie du blé, <i>Sitodiplosis mosellana</i>, et pour orienter le dépistage. Il surveille aussi l’apparition de populations de cécidomyie du blé ayant surmonté la résistance conférée par le gène <i>Sm1</i>.",
      mbGlance: "En 2026, {t} pièges à phéromones Midgebusters répartis en Saskatchewan, en Alberta et au Manitoba ont été relevés {c} fois entre le {a} et le {b}. Ensemble, ils ont capturé {m} cécidomyies du blé.",
      kTraps: "pièges", kChecks: "relevés", kMidge: "cécidomyies capturées", kPeriod: "période de piégeage",
      mapSeason: "Où les cécidomyies du blé ont été capturées : moyenne par piège pour la saison", mapWeek: "Quand les cécidomyies du blé volaient : moyenne par piège, semaine par semaine",
      legSeason: "Cécidomyies par piège, saison", legWeek: "Cécidomyies par piège, semaine", legNoCheck: "Aucun piège relevé cette semaine-là", legZero: "0",
      hexTipMb: "<b>{n} piège(s)</b><br>Moyenne par piège : {m}<br>Première capture : {f}", hexTipPeak: "<br>Semaine de pointe : {p}", hexTipWk: "<b>{w}</b><br>{r} piège(s) relevé(s) sur {n}<br>Moyenne par piège : {m}", hexTipWkNo: "<b>{w}</b><br>Aucun piège relevé",
      weekSl: "Semaine", chNet: "Nombre moyen de cécidomyies du blé par piège, par semaine (tous les pièges relevés cette semaine-là)", chStage: "Part des captures selon le stade de la culture (Zadoks)",
      thWeek: "Semaine", thTraps: "Pièges relevés", thMean: "Moyenne par piège", thTotal: "Cécidomyies capturées", thZ: "Stade médian de la culture (Zadoks)", thStage: "Stade de la culture", thShare: "Part des captures", thHexes: "Centre de l’hexagone",
      stages: { pre: "Avant l’épiaison (Zadoks inférieur à 50)", heading: "Épiaison (Zadoks 50 à 59)", flowering: "Floraison (Zadoks 60 à 69)", milk: "Grain laiteux (Zadoks 70 à 79)", dough: "Grain pâteux et après (Zadoks 80+)" },
      mbAbout: "À propos de ces cartes", mbAboutList: ["Pour protéger la vie privée des producteurs, les emplacements des pièges sont regroupés en hexagones de 50 km. Chaque valeur correspond à la capture moyenne par piège dans l’hexagone. Les noms des exploitations et l’emplacement des champs ne sont pas indiqués.",
        "Les pièges à phéromones attirent les cécidomyies mâles. Les captures indiquent où et quand les cécidomyies volaient. Elles ne mesurent pas les dommages à la culture.",
        "Chaque capture est comptée dans la semaine où le piège a été relevé. Elle peut donc inclure des cécidomyies capturées à la fin de la semaine précédente.",
        "Dans environ la moitié des pièges, des cécidomyies étaient déjà présentes au premier relevé. L’émergence pourrait donc y avoir commencé avant l’installation des pièges."],
      mbCredit: "Données : réseau de piégeage à phéromones Midgebusters, 2026 (AAC Saskatoon). Merci aux producteurs, aux agronomes, aux détaillants et aux chercheurs qui ont installé et relevé les pièges.",
      mbLiveNote: "Dénombrements en direct de ce site Web pour {y} : {u} dénombrement(s) n’ont pas pu être associés à un piège inscrit et ne sont pas cartographiés. Les dénombrements n’ont pas été vérifiés.",
      weekOf: "Semaine du {d}", months: ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"]
    }
  };

  /* ------------------------------------------------------------------ choice lists (names = XLSForm / sheet codes) */
  var CH = {
    yes_no: [["yes", "Yes", "Oui"], ["no", "No", "Non"], ["not_sure", "Not sure", "Je ne sais pas"]],
    province: [["SK", "Saskatchewan", "Saskatchewan"], ["AB", "Alberta", "Alberta"], ["MB", "Manitoba", "Manitoba"], ["BC", "British Columbia", "Colombie-Britannique"], ["ON", "Ontario", "Ontario"], ["QC", "Quebec", "Québec"]],
    crop_type: [["canola", "Canola", "Canola"], ["spring_wheat", "Spring wheat", "Blé de printemps"], ["durum_wheat", "Durum wheat", "Blé dur"], ["winter_wheat", "Winter wheat", "Blé d’hiver"], ["barley", "Barley", "Orge"], ["oats", "Oats", "Avoine"],
      ["field_peas", "Field peas", "Pois des champs"], ["lentils", "Lentils", "Lentilles"], ["chickpeas", "Chickpeas", "Pois chiches"], ["flax", "Flax", "Lin"], ["other", "Other", "Autre"]],
    growth_stage: [["emergence", "Emergence", "Émergence"], ["cotyledon", "Cotyledon", "Cotylédon"], ["2_4_leaf", "2–4 leaf", "2 à 4 feuilles"], ["6_leaf_plus", "6 leaf or more", "6 feuilles ou plus"], ["vegetative", "Vegetative", "Végétatif"],
      ["flowering", "Flowering or heading", "Floraison ou épiaison"], ["pod_fill", "Pod fill or grain fill", "Remplissage des gousses ou du grain"], ["maturity", "Maturity", "Maturité"]],
    pest_species: [["flea_beetle", "Flea beetle", "Altise"], ["aster_leafhopper", "Aster leafhopper", "Cicadelle de l’aster"], ["lygus_bug", "Lygus bug", "Punaise terne"], ["aphid", "Aphids", "Pucerons"], ["cereal_leaf_beetle", "Cereal leaf beetle", "Criocère des céréales"],
      ["wheat_midge", "Wheat midge", "Cécidomyie du blé"], ["bertha_armyworm", "Bertha armyworm", "Légionnaire bertha"], ["grasshopper", "Grasshopper", "Sauterelle"], ["cutworm", "Cutworm", "Ver-gris"], ["other", "Other pest", "Autre insecte nuisible"], ["unknown", "Not sure – need help", "Pas sûr – besoin d’aide"]],
    sampling_method: [["visual", "Visual inspection", "Inspection visuelle"], ["sweep_5", "Sweep net – 5 sweeps", "Filet fauchoir – 5 coups"], ["sweep_10", "Sweep net – 10 sweeps", "Filet fauchoir – 10 coups"], ["sweep_25", "Sweep net – 25 sweeps", "Filet fauchoir – 25 coups"],
      ["per_plant", "Count per plant", "Compte par plante"], ["yellow_sticky", "Yellow sticky card", "Carte collante jaune"], ["pheromone_trap", "Pheromone trap", "Piège à phéromones"], ["beating_sheet", "Beating sheet", "Drap de battage"], ["other", "Other method", "Autre méthode"]],
    density_level: [["low", "Low – just noticed a few", "Faible – j’en ai remarqué quelques-uns"], ["medium", "Medium – starting to see damage", "Moyen – je commence à voir des dommages"], ["high", "High – getting concerned", "Élevé – je m’inquiète"], ["very_high", "Very high – heavy pressure", "Très élevé – forte pression"]],
    severity: [["none", "None – no damage yet", "Aucun – pas de dommages"], ["light", "Light – less than 10 percent", "Léger – moins de 10 pour cent"], ["moderate", "Moderate – 10 to 25 percent", "Modéré – 10 à 25 pour cent"], ["severe", "Severe – more than 25 percent", "Grave – plus de 25 pour cent"]],
    beneficial_type: [["lady_beetle", "Lady beetles", "Coccinelles"], ["lacewing", "Lacewings", "Chrysopes"], ["parasitoid_wasp", "Parasitic wasps", "Guêpes parasites"], ["aphid_mummy", "Aphid mummies", "Momies de pucerons"], ["ground_beetle", "Ground beetles", "Carabes"],
      ["hover_fly", "Hover flies", "Syrphes"], ["spider", "Spiders", "Araignées"], ["other", "Other beneficial", "Autre insecte utile"]],
    abundance: [["few", "Few – 1 to 5", "Peu – 1 à 5"], ["moderate", "Moderate – 6 to 20", "Modéré – 6 à 20"], ["abundant", "Many – more than 20", "Nombreux – plus de 20"]],
    mb_province: [["AB", "Alberta", "Alberta"], ["SK", "Saskatchewan", "Saskatchewan"], ["MB", "Manitoba", "Manitoba"], ["other", "Other", "Autre"]]
  };
  function chLabel(list, code) { var r = (CH[list] || []).filter(function (c) { return c[0] === code; })[0]; return r ? (lang === "fr" ? r[2] : r[1]) : code === "none" ? (lang === "fr" ? "Non indiqué" : "Not given") : code; }

  // Zadoks growth scale for wheat (codes and descriptions as in the Midgebusters MASTER sheet; French is a draft)
  var ZAD = [
    ["Germination", "Germination", [[0, "Dry seed", "Semence sèche"], [1, "Beginning of seed imbibition", "Début de l’imbibition"], [3, "Imbibition complete", "Imbibition terminée"], [5, "Radicle emerged from seed", "Radicule sortie de la semence"], [7, "Coleoptile just visible", "Coléoptile juste visible"], [9, "Coleoptile emerged at soil surface", "Coléoptile sorti à la surface du sol"]]],
    ["Seedling development", "Développement de la plantule", [[10, "First leaf through coleoptile", "Première feuille sortie du coléoptile"], [11, "First leaf unfolded", "Première feuille étalée"], [12, "Two leaves unfolded", "Deux feuilles étalées"], [13, "Three leaves unfolded", "Trois feuilles étalées"], [14, "Four leaves unfolded", "Quatre feuilles étalées"],
      [15, "Five leaves unfolded", "Cinq feuilles étalées"], [16, "Six leaves unfolded", "Six feuilles étalées"], [17, "Seven leaves unfolded", "Sept feuilles étalées"], [18, "Eight leaves unfolded", "Huit feuilles étalées"], [19, "Nine or more leaves unfolded", "Neuf feuilles étalées ou plus"]]],
    ["Tillering", "Tallage", [[20, "Main shoot only", "Maître-brin seulement"], [21, "Main shoot + 1 tiller", "Maître-brin + 1 talle"], [22, "Main shoot + 2 tillers", "Maître-brin + 2 talles"], [23, "Main shoot + 3 tillers", "Maître-brin + 3 talles"], [24, "Main shoot + 4 tillers", "Maître-brin + 4 talles"],
      [25, "Main shoot + 5 tillers", "Maître-brin + 5 talles"], [26, "Main shoot + 6 tillers", "Maître-brin + 6 talles"], [27, "Main shoot + 7 tillers", "Maître-brin + 7 talles"], [28, "Main shoot + 8 tillers", "Maître-brin + 8 talles"], [29, "Main shoot + 9 or more tillers", "Maître-brin + 9 talles ou plus"]]],
    ["Stem elongation", "Montaison", [[30, "Pseudostem erection; stem elongation begins", "Redressement du pseudo-tige; début de la montaison"], [31, "First node detectable", "Premier nœud décelable"], [32, "Second node detectable", "Deuxième nœud décelable"], [33, "Third node detectable", "Troisième nœud décelable"],
      [34, "Fourth node detectable", "Quatrième nœud décelable"], [35, "Fifth node detectable", "Cinquième nœud décelable"], [36, "Sixth node detectable", "Sixième nœud décelable"], [37, "Flag leaf just visible", "Dernière feuille juste visible"], [39, "Flag leaf ligule/collar visible", "Ligule de la dernière feuille visible"]]],
    ["Booting", "Gonflement", [[40, "Booting begins", "Début du gonflement"], [41, "Flag leaf sheath extending", "Allongement de la gaine de la dernière feuille"], [45, "Boot swollen", "Gaine gonflée"], [47, "Flag leaf sheath opening", "Ouverture de la gaine de la dernière feuille"], [49, "First awns visible (awned cultivars)", "Premières barbes visibles (cultivars barbus)"]]],
    ["Heading (ear emergence)", "Épiaison", [[50, "First spikelet visible", "Premier épillet visible"], [51, "Beginning of heading", "Début de l’épiaison"], [53, "25% of head emerged", "25 % de l’épi sorti"], [55, "50% of head emerged", "50 % de l’épi sorti"], [57, "75% of head emerged", "75 % de l’épi sorti"], [59, "Head emergence complete", "Épiaison terminée"]]],
    ["Anthesis (flowering)", "Floraison (anthèse)", [[60, "Beginning of flowering", "Début de la floraison"], [61, "Anthesis begins", "Début de l’anthèse"], [65, "Anthesis half complete", "Anthèse à moitié terminée"], [69, "Anthesis complete", "Anthèse terminée"]]],
    ["Milk development", "Grain laiteux", [[70, "Early grain development", "Début du développement du grain"], [71, "Kernel watery ripe", "Grain aqueux"], [73, "Early milk", "Début du stade laiteux"], [75, "Medium milk", "Stade laiteux moyen"], [77, "Late milk", "Fin du stade laiteux"]]],
    ["Dough development", "Grain pâteux", [[80, "Beginning of dough development", "Début du stade pâteux"], [83, "Early dough", "Pâteux précoce"], [85, "Soft dough", "Pâteux mou"], [87, "Hard dough", "Pâteux dur"]]],
    ["Ripening", "Maturation", [[90, "Ripening begins", "Début de la maturation"], [91, "Kernel hard; difficult to divide with thumbnail", "Grain dur, difficile à couper avec l’ongle"], [92, "Kernel hard; cannot be dented with thumbnail (physiological maturity)", "Grain dur, ne se marque plus à l’ongle (maturité physiologique)"],
      [93, "Kernel loosening during daytime", "Grain qui se détache le jour"], [94, "Over-ripe; straw dead and collapsing", "Surmaturité; paille morte qui s’affaisse"], [95, "Seed dormant", "Semence dormante"], [96, "Viable seed; about 50% germination", "Semence viable; environ 50 % de germination"],
      [97, "Seed no longer dormant", "Semence non dormante"], [98, "Secondary dormancy induced", "Dormance secondaire induite"], [99, "Secondary dormancy lost", "Dormance secondaire levée"]]]
  ];

  /* ------------------------------------------------------------------ form definitions */
  var t2 = function (en, fr) { return { en: en, fr: fr }; };
  var REL = { benYes: function (v) { return v.beneficials_seen === "yes"; } };
  var FORMS = {
    iris: [
      { t: "note", n: "privacy_notice", l: t2("Privacy protection", "Protection des renseignements personnels"),
        h: t2("Your exact field location is confidential and will NOT be shown publicly. We display data as general areas only.", "L’emplacement exact de votre champ est confidentiel et ne sera PAS affiché publiquement. Les données sont présentées par zones générales seulement.") },
      { t: "geo", n: "observation_location", lat: "latitude", lon: "longitude", acc: "location_accuracy_m", req: 1, l: t2("Location of the observation", "Emplacement de l’observation"),
        h: t2("GPS will detect your position when you tap “Use my location”.", "Le GPS détectera votre position lorsque vous toucherez « Utiliser ma position ».") },
      { t: "select1", n: "share_exact_location", list: "yes_no", def: "no", l: t2("Share exact GPS location with researchers?", "Communiquer les coordonnées GPS exactes aux chercheurs?"), h: t2("Public maps show general area only.", "Les cartes publiques affichent uniquement la zone générale.") },
      { t: "group", l: t2("Location", "Emplacement") },
      { t: "select1", n: "province", list: "province", req: 1, def: "SK", l: t2("Province", "Province") },
      { t: "text", n: "municipality", req: 1, l: t2("Municipality or county", "Municipalité ou comté"), h: t2("Example: RM of Sherwood No. 159", "Exemple : MR de Sherwood no 159") },
      { t: "text", n: "field_name", l: t2("Field name or number", "Nom ou numéro du champ") },
      { t: "group", l: t2("Crop information", "Renseignements sur la culture") },
      { t: "select1", n: "crop_type", list: "crop_type", req: 1, l: t2("What crop is growing?", "Quelle culture est en place?") },
      { t: "select1", n: "growth_stage", list: "growth_stage", l: t2("Crop stage", "Stade de croissance") },
      { t: "group", l: t2("Pest observation", "Observation des insectes nuisibles") },
      { t: "select1", n: "pest_species", list: "pest_species", req: 1, l: t2("What pest did you see?", "Quel insecte nuisible avez-vous observé?"),
        h: t2("If you see several pests, send a separate report for each.", "Si vous observez plusieurs insectes nuisibles, envoyez un rapport distinct pour chacun.") },
      { t: "photo", n: "pest_photo", req: 1, l: t2("Photo of this pest or damage", "Photo de cet insecte nuisible ou des dommages"), h: t2("Required – helps verify the identification.", "Obligatoire – aide à vérifier l’identification.") },
      { t: "select1", n: "sampling_method", list: "sampling_method", req: 1, l: t2("How did you check for pests?", "Comment avez-vous vérifié la présence d’insectes nuisibles?") },
      { t: "int", n: "pest_count", min: 0, max: 10000000, l: t2("Number of pests counted", "Nombre d’insectes nuisibles comptés"), h: t2("Actual count, if you counted them.", "Nombre réel, si vous les avez comptés.") },
      { t: "select1", n: "population_level", list: "density_level", req: 1, l: t2("How many of THIS pest?", "Combien de CET insecte nuisible?") },
      { t: "select1", n: "damage_level", list: "severity", req: 1, l: t2("Damage from THIS pest", "Dommages causés par CET insecte nuisible") },
      { t: "group", l: t2("Beneficial insects", "Insectes utiles"), h: t2("Good bugs that eat pests", "Bons insectes qui mangent les ravageurs") },
      { t: "select1", n: "beneficials_seen", list: "yes_no", l: t2("Did you see any beneficial insects?", "Avez-vous observé des insectes utiles?"), h: t2("Lady beetles, lacewings, parasitic wasps, spiders", "Coccinelles, chrysopes, guêpes parasites, araignées") },
      { t: "selectN", n: "beneficial_types", list: "beneficial_type", rel: "benYes", l: t2("What types?", "Quels types?"), h: t2("Select all you saw.", "Sélectionnez tous ceux que vous avez observés.") },
      { t: "select1", n: "beneficial_amount", list: "abundance", rel: "benYes", l: t2("How many?", "Combien?") },
      { t: "photo", n: "beneficial_photo", rel: "benYes", l: t2("Photo of beneficial", "Photo de l’insecte utile") },
      { t: "group", l: t2("Additional details", "Renseignements supplémentaires") },
      { t: "text", n: "observer_name", l: t2("Your name", "Votre nom") },
      { t: "email", n: "observer_email", l: t2("E-mail for alerts", "Courriel pour les alertes"), h: t2("Get notifications about pest activity.", "Recevoir des avis sur l’activité des ravageurs.") },
      { t: "photo", n: "additional_photo", l: t2("Additional photo", "Photo supplémentaire") },
      { t: "textarea", n: "notes", l: t2("Any other observations?", "Autres observations?") },
      { t: "note", n: "multiple_pest_info", l: t2("Seeing other pests too?", "Vous observez d’autres insectes nuisibles?"), h: t2("You can send another quick report for a different pest species.", "Vous pouvez envoyer un autre rapport rapide pour une autre espèce.") }
    ],
    mb_site: [
      { t: "text", n: "SiteNameID", req: 1, l: t2("Site name", "Nom du site"),
        h: t2("A short name for this trap, for example the nearest town and a number. Use exactly the same name for every count.", "Un nom court pour ce piège, par exemple la ville la plus proche et un numéro. Utilisez exactement le même nom pour chaque relevé.") },
      { t: "text", n: "Trap #", l: t2("Trap number", "Numéro du piège"), h: t2("The number on your trap kit, if any.", "Le numéro inscrit sur votre trousse de piégeage, s’il y en a un.") },
      { t: "select1", n: "Province", list: "mb_province", req: 1, l: t2("Province", "Province") },
      { t: "text", n: "Nearest town", req: 1, l: t2("Nearest town", "Ville la plus proche") },
      { t: "geo", n: "trap_location", lat: "Latitude", lon: "Longitude", req: 1, l: t2("Trap location", "Emplacement du piège"),
        h: t2("Stand beside the trap and tap “Use my location”, or click the map, or type the coordinates.", "Placez-vous à côté du piège et touchez « Utiliser ma position », ou cliquez sur la carte, ou entrez les coordonnées.") },
      { t: "text", n: "Trap operator", req: 1, l: t2("Trap operator (your name)", "Opérateur du piège (votre nom)") },
      { t: "email", n: "Operator email", req: 1, l: t2("Operator e-mail", "Courriel de l’opérateur") },
      { t: "email", n: "Operator's boss's email", l: t2("Your supervisor’s e-mail (if applicable)", "Courriel de votre superviseur (s’il y a lieu)") },
      { t: "date", n: "Trap set date", req: 1, def: "today", l: t2("Trap set date", "Date d’installation du piège") },
      { t: "text", n: "WheatVariety", l: t2("Wheat variety", "Variété de blé") },
      { t: "group", l: t2("Midge-tolerant wheat (fill in when you have the results, if it applies)", "Blé tolérant à la cécidomyie (à remplir lorsque vous aurez les résultats, s’il y a lieu)") },
      { t: "dec", n: "Percent_Tolerant_Variety", min: 0, max: 100, l: t2("Tolerant variety (%)", "Variété tolérante (%)") },
      { t: "dec", n: "Percent_Refuge_Variety", min: 0, max: 100, l: t2("Refuge variety (%)", "Variété refuge (%)"), h: t2("Certified seed is 90% tolerant and 10% refuge.", "Les semences certifiées sont composées à 90 % de la variété tolérante et à 10 % de la variété refuge.") },
      { t: "dec", n: "Percent_refuge_change", min: -100, max: 100, l: t2("Change in refuge from the certified 90:10 (percentage points)", "Variation du refuge par rapport au rapport certifié 90:10 (points de pourcentage)"),
        h: t2("When you receive the refuge-check results for this field.", "Lorsque vous recevrez les résultats de la vérification du refuge pour ce champ.") }
    ],
    mb_count: [
      { t: "text", n: "SiteNameID", req: 1, remember: 1, l: t2("Site name", "Nom du site"), h: t2("Exactly the same name you used when you registered the trap.", "Exactement le même nom que lors de l’inscription du piège.") },
      { t: "date", n: "Count_date", req: 1, def: "today", l: t2("Date of this check", "Date de ce relevé") },
      { t: "int", n: "WheatMidgeCount", req: 1, min: 0, max: 1000000, l: t2("Number of wheat midge on the sticky card", "Nombre de cécidomyies du blé sur la carte collante"),
        h: t2("Only the midge caught since your last check, not a running total.", "Seulement les cécidomyies capturées depuis votre dernier relevé, et non un total cumulatif.") },
      { t: "zadoks", n: "Crop_Stage", l: t2("Crop stage (Zadoks scale)", "Stade de la culture (échelle de Zadoks)") },
      { t: "group", l: t2("Head counts (when midge are on the trap and the crop is at Zadoks 50 or later)", "Dénombrement sur les épis (lorsque des cécidomyies sont sur le piège et que la culture est au stade Zadoks 50 ou plus)") },
      { t: "dec", n: "No.Midge/5_spikes(YieldET)", min: 0, max: 10000, l: t2("Average number of midge per 5 heads (yield threshold check)", "Nombre moyen de cécidomyies par 5 épis (vérification du seuil pour le rendement)") },
      { t: "dec", n: "No.Midge/10_spikes(GradeET)", min: 0, max: 10000, l: t2("Average number of midge per 10 heads (grade threshold check)", "Nombre moyen de cécidomyies par 10 épis (vérification du seuil pour le grade)") },
      { t: "group", l: t2("Wheat-head samples for the lab", "Échantillons d’épis pour le laboratoire") },
      { t: "date", n: "DateSpikeCOLLECT_1", l: t2("Date of the first sample (end of trapping)", "Date du premier échantillon (fin du piégeage)") },
      { t: "date", n: "DateSpikeCOLLECT_2", l: t2("Date of the second sample (harvest)", "Date du deuxième échantillon (récolte)") }
    ]
  };
  var FORM_EP = { iris: "iris", mb_site: "mb", mb_count: "mb" };

  /* ------------------------------------------------------------------ form state */
  var ST = {};
  function freshState(key, keep) {
    var v = {};
    FORMS[key].forEach(function (f) { if (f.def === "today") v[f.n] = todayISO(); else if (f.def !== undefined) v[f.n] = f.def; });
    if (keep) Object.keys(keep).forEach(function (k) { v[k] = keep[k]; });
    if (key === "mb_count") { try { var r = localStorage.getItem("iris-mb-sitename"); if (r) { v.SiteNameID = r; v.__remember = true; } } catch (e) { /* storage blocked */ } }
    return { v: v, ph: {}, start: new Date().toISOString(), status: null, id: null, errs: {}, msg: null };
  }
  function st(key) { return ST[key] || (ST[key] = freshState(key)); }
  function visible(f, v) { return !f.rel || REL[f.rel](v); }

  /* ------------------------------------------------------------------ form rendering */
  function fid(key, n) { return "sv-" + key + "-" + String(n).replace(/[^A-Za-z0-9_]/g, "_"); }
  function fieldHTML(key, f, s) {
    var v = s.v, id = fid(key, f.n), err = s.errs[f.n], h = "";
    if (f.t === "group") return '<h3 class="svg">' + esc(L(f.l)) + "</h3>" + (f.h ? '<p class="small">' + esc(L(f.h)) + "</p>" : "");
    if (f.t === "note") return '<div class="note svnote"><b>' + esc(L(f.l)) + "</b><br>" + esc(L(f.h)) + "</div>";
    var lab = esc(L(f.l)) + (f.req ? ' <span class="rq" aria-hidden="true">*</span>' : ' <span class="op">(' + esc(T("opt")) + ")</span>");
    var hint = f.h ? '<div class="hint" id="' + id + '-h">' + esc(L(f.h)) + "</div>" : "";
    var desc = (f.h ? id + "-h " : "") + (err ? id + "-e" : "");
    var aria = (desc ? ' aria-describedby="' + desc.trim() + '"' : "") + (f.req ? ' aria-required="true"' : "") + (err ? ' aria-invalid="true"' : "");
    h += '<div class="fld' + (err ? " err" : "") + '" data-f="' + esc(f.n) + '"' + (visible(f, v) ? "" : " hidden") + ">";
    if (f.t === "select1" || f.t === "selectN") {
      h += '<fieldset id="' + id + '"' + aria + '><legend>' + lab + "</legend>" + hint + '<div class="opts">';
      CH[f.list].forEach(function (c) {
        var on = f.t === "select1" ? v[f.n] === c[0] : (v[f.n] || []).indexOf(c[0]) >= 0;
        h += '<label class="opt"><input type="' + (f.t === "select1" ? "radio" : "checkbox") + '" name="' + esc(key + "__" + f.n) + '" data-n="' + esc(f.n) + '" value="' + esc(c[0]) + '"' + (on ? " checked" : "") + "> " + esc(lang === "fr" ? c[2] : c[1]) + "</label>";
      });
      h += "</div></fieldset>";
    } else if (f.t === "geo") {
      var la = v[f.lat], lo = v[f.lon];
      h += '<fieldset id="' + id + '"' + aria + '><legend>' + lab + "</legend>" + hint +
        '<div class="btnrow"><button type="button" class="sec fm" data-geo="' + esc(f.n) + '">' + esc(T("geoUse")) + '</button><span class="small" role="status" id="' + id + '-s">' +
        (la !== undefined && la !== "" ? esc(fmt(T("geoSet"), { lat: Number(la).toFixed(5), lon: Number(lo).toFixed(5) }) + (v[f.acc] ? fmt(T("geoAcc"), { a: Math.round(v[f.acc]) }) : "")) : "") + "</span></div>" +
        '<div class="small">' + esc(T("geoClick")) + '</div><div class="geomap" id="' + id + '-map"></div>' +
        '<div class="geoxy"><label>' + esc(T("lat")) + ' <input type="number" step="any" min="41" max="84" inputmode="decimal" data-n="' + esc(f.lat) + '" value="' + esc(la === undefined ? "" : la) + '"></label>' +
        '<label>' + esc(T("lon")) + ' <input type="number" step="any" min="-142" max="-52" inputmode="decimal" data-n="' + esc(f.lon) + '" value="' + esc(lo === undefined ? "" : lo) + '"></label></div></fieldset>';
    } else if (f.t === "photo") {
      var p = s.ph[f.n];
      h += '<fieldset id="' + id + '"' + aria + '><legend>' + lab + "</legend>" + hint +
        '<label class="btn photo"><input type="file" accept="image/*" data-photo="' + esc(f.n) + '" hidden>' + esc(T("photoPick")) + "</label>" +
        '<div class="phprev" id="' + id + '-p">' + (p ? '<img src="' + p.url + '" alt=""><span class="small">' + esc(fmt(T("photoReady"), { kb: nf(p.kb) })) + '</span> <button type="button" class="linkbtn" data-rmphoto="' + esc(f.n) + '">' + esc(T("photoRm")) + "</button>" : "") + "</div></fieldset>";
    } else if (f.t === "zadoks") {
      h += '<label class="lbl2" for="' + id + '">' + lab + "</label>" + hint + '<select id="' + id + '" data-n="' + esc(f.n) + '"' + aria + '><option value="">' + esc(T("select")) + "</option>";
      ZAD.forEach(function (g, gi) {
        h += '<optgroup label="' + esc(gi + " – " + (lang === "fr" ? g[1] : g[0])) + '">';
        g[2].forEach(function (z) { var c = String(z[0]); h += '<option value="' + c + '"' + (String(v[f.n]) === c ? " selected" : "") + ">" + (z[0] < 10 ? "0" : "") + c + " – " + esc(lang === "fr" ? z[2] : z[1]) + "</option>"; });
        h += "</optgroup>";
      });
      h += "</select>";
    } else {
      var type = { text: "text", email: "email", date: "date", int: "number", dec: "number" }[f.t], val = v[f.n] === undefined ? "" : v[f.n];
      h += '<label class="lbl2" for="' + id + '">' + lab + "</label>" + hint;
      if (f.t === "textarea") h += '<textarea id="' + id + '" data-n="' + esc(f.n) + '" rows="3" maxlength="4000"' + aria + ">" + esc(val) + "</textarea>";
      else h += '<input id="' + id + '" type="' + type + '" data-n="' + esc(f.n) + '" value="' + esc(val) + '"' + aria +
        (f.t === "int" ? ' step="1" inputmode="numeric"' : f.t === "dec" ? ' step="any" inputmode="decimal"' : "") +
        (f.min !== undefined ? ' min="' + f.min + '"' : "") + (f.max !== undefined ? ' max="' + f.max + '"' : "") +
        (f.t === "email" ? ' autocomplete="email" maxlength="200"' : f.t === "text" ? ' maxlength="200"' : "") + ">";
      if (f.remember) h += '<label class="chk"><input type="checkbox" data-remember="1"' + (v.__remember ? " checked" : "") + "> <span>" + esc(T("remember")) + "</span></label>";
    }
    if (err) h += '<div class="emsg" id="' + id + '-e">' + esc(err) + "</div>";
    return h + "</div>";
  }

  function formHTML(key) {
    var s = st(key), ep = endpoint(FORM_EP[key]), h = "";
    if (s.status === "sent") {
      h += '<div class="note ok" role="status"><b>' + esc(fmt(T(key === "iris" ? "sent" : "sentMb"), { id: s.id })) + "</b></div>";
      if (key === "iris") h += '<div class="note svnote"><b>' + esc(L(FORMS.iris[FORMS.iris.length - 1].l)) + "</b><br>" + esc(L(FORMS.iris[FORMS.iris.length - 1].h)) + "</div>";
      h += '<div class="btnrow">' + (key === "iris" ? '<button type="button" class="pri fm" data-again="same">' + esc(T("another")) + "</button>" : "") +
        '<button type="button" class="sec fm" data-again="new">' + esc(T(key === "iris" ? "newRep" : "newMb")) + "</button></div>";
      return h;
    }
    var errs = Object.keys(s.errs);
    if (errs.length) h += '<div class="note warn" role="alert" id="sv-' + key + '-errsum"><b>' + esc(fmt(T("fixErr"), { n: errs.length })) + "</b><ul>" +
      errs.map(function (n) { var f = FORMS[key].filter(function (x) { return x.n === n; })[0]; return '<li><a href="#' + fid(key, n) + '">' + esc(f ? L(f.l) : n) + "</a></li>"; }).join("") + "</ul></div>";
    if (s.msg) h += '<div class="note warn" role="alert">' + esc(s.msg) + "</div>";
    h += '<form class="svform" data-form="' + key + '" novalidate><p class="small">' + esc(T("reqKey")) + "</p>";
    h += '<div class="hp" aria-hidden="true"><label>Website <input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>';
    FORMS[key].forEach(function (f) { h += fieldHTML(key, f, s); });
    h += '<p class="small">' + esc(T(key === "iris" ? "privIris" : "privMb")) + "</p>";
    h += '<div class="btnrow"><button type="submit" class="pri fm"' + (ep && s.status !== "sending" ? "" : " disabled") + ">" +
      esc(!ep ? T("closedBtn") : s.status === "sending" ? T("sending") : T(key === "iris" ? "send" : "sendMb")) + "</button></div></form>";
    return h;
  }

  /* ------------------------------------------------------------------ form behaviour */
  var geoMaps = {};
  function bindForm(key, root) {
    var s = st(key), form = root.querySelector("form.svform");
    root.querySelectorAll("[data-again]").forEach(function (b) {
      b.addEventListener("click", function () {
        var keep = null;
        if (b.getAttribute("data-again") === "same") { keep = {}; ["latitude", "longitude", "location_accuracy_m", "share_exact_location", "province", "municipality", "field_name", "crop_type", "growth_stage", "observer_name", "observer_email"].forEach(function (k) { if (s.v[k] !== undefined) keep[k] = s.v[k]; }); }
        ST[key] = freshState(key, keep); renderFormInto(key);
      });
    });
    if (!form) return;
    form.addEventListener("input", onInput); form.addEventListener("change", onInput);
    function onInput(e) {
      var el = e.target, n = el.getAttribute("data-n");
      if (el.getAttribute("data-remember")) { s.v.__remember = el.checked; return; }
      if (el.getAttribute("data-photo")) { if (e.type === "change") takePhoto(key, el); return; }
      if (!n) return;
      if (el.type === "checkbox") { var a = s.v[n] || []; a = a.filter(function (x) { return x !== el.value; }); if (el.checked) a.push(el.value); s.v[n] = a; }
      else if (el.type === "radio") { if (el.checked) s.v[n] = el.value; }
      else s.v[n] = el.value;
      if (FORMS[key].some(function (f) { return f.t === "geo" && (f.lat === n || f.lon === n); })) syncGeo(key);
      FORMS[key].forEach(function (f) { if (f.rel) { var w = form.querySelector('.fld[data-f="' + cssq(f.n) + '"]'); if (w) w.hidden = !visible(f, s.v); } });
      if (s.errs[n]) { delete s.errs[n]; var w2 = el.closest(".fld"); if (w2) { w2.classList.remove("err"); var m = w2.querySelector(".emsg"); if (m) m.remove(); } }
    }
    form.querySelectorAll("[data-rmphoto]").forEach(bindRm);
    function bindRm(b) { b.addEventListener("click", function () { delete s.ph[b.getAttribute("data-rmphoto")]; renderPhoto(key, b.getAttribute("data-rmphoto")); }); }
    form.querySelectorAll("[data-geo]").forEach(function (b) {
      b.addEventListener("click", function () {
        var f = FORMS[key].filter(function (x) { return x.n === b.getAttribute("data-geo"); })[0], msg = $(fid(key, f.n) + "-s");
        if (!navigator.geolocation) { msg.textContent = T("geoErr"); return; }
        msg.textContent = T("geoBusy");
        navigator.geolocation.getCurrentPosition(function (p) { setGeo(key, f, p.coords.latitude, p.coords.longitude, p.coords.accuracy); },
          function () { msg.textContent = T("geoErr"); }, { enableHighAccuracy: true, timeout: 20000, maximumAge: 0 });
      });
    });
    FORMS[key].forEach(function (f) { if (f.t === "geo") makeGeoMap(key, f); });
    form.addEventListener("submit", function (e) { e.preventDefault(); submit(key); });
  }
  function cssq(s) { return String(s).replace(/["\\]/g, "\\$&"); }
  function makeGeoMap(key, f) {
    var el = $(fid(key, f.n) + "-map"); if (!el || !Lf) return;
    var s = st(key), m = Lf.map(el, { scrollWheelZoom: false, minZoom: 3, maxZoom: 15 }).setView([52, -106], 4);
    Lf.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", { maxZoom: 17, attribution: "Esri, Maxar, Earthstar Geographics" }).addTo(m);
    Lf.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}", { maxZoom: 17 }).addTo(m);
    var mk = null;
    function place() { var la = Number(s.v[f.lat]), lo = Number(s.v[f.lon]);
      if (s.v[f.lat] !== undefined && s.v[f.lat] !== "" && isFinite(la) && isFinite(lo) && la >= 41 && la <= 84 && lo >= -142 && lo <= -52) {
        if (!mk) mk = Lf.circleMarker([la, lo], { radius: 8, color: "#fff", weight: 2, fillColor: "#BD0026", fillOpacity: 1 }).addTo(m); else mk.setLatLng([la, lo]);
      } else if (mk) { m.removeLayer(mk); mk = null; } }
    m.on("click", function (e) { setGeo(key, f, e.latlng.lat, e.latlng.lng, null); });
    geoMaps[key + "|" + f.n] = { map: m, place: place };
    place(); if (mk) m.setView(mk.getLatLng(), 11);
    SV.maps.push(m);
  }
  function syncGeo(key) { Object.keys(geoMaps).forEach(function (k) { if (k.indexOf(key + "|") === 0) geoMaps[k].place(); }); }
  function setGeo(key, f, la, lo, acc) {
    var s = st(key); s.v[f.lat] = Math.round(la * 1e6) / 1e6; s.v[f.lon] = Math.round(lo * 1e6) / 1e6; if (f.acc) s.v[f.acc] = acc ? Math.round(acc) : "";
    var root = $(fid(key, f.n)); if (!root) return;
    root.querySelector('input[data-n="' + cssq(f.lat) + '"]').value = s.v[f.lat]; root.querySelector('input[data-n="' + cssq(f.lon) + '"]').value = s.v[f.lon];
    $(fid(key, f.n) + "-s").textContent = fmt(T("geoSet"), { lat: s.v[f.lat].toFixed(5), lon: s.v[f.lon].toFixed(5) }) + (acc ? fmt(T("geoAcc"), { a: Math.round(acc) }) : "");
    var g = geoMaps[key + "|" + f.n]; if (g) { g.place(); if (acc) g.map.setView([la, lo], 13); }
    if (st(key).errs[f.n]) { delete st(key).errs[f.n]; root.closest(".fld").classList.remove("err"); var em = root.closest(".fld").querySelector(".emsg"); if (em) em.remove(); }
  }
  function takePhoto(key, input) {
    var n = input.getAttribute("data-photo"), file = input.files && input.files[0]; if (!file) return;
    resizePhoto(file, function (err, p) { if (err) { $(fid(key, n) + "-p").textContent = T("photoErr"); return; } st(key).ph[n] = p; delete st(key).errs[n]; renderPhoto(key, n); });
  }
  function resizePhoto(file, cb) {
    var fr = new FileReader();
    fr.onerror = function () { cb("read"); };
    fr.onload = function () {
      var img = new Image();
      img.onerror = function () { cb("decode"); };
      img.onload = function () {
        var mx = 1600, k = Math.min(1, mx / Math.max(img.width, img.height)), c = document.createElement("canvas");
        c.width = Math.max(1, Math.round(img.width * k)); c.height = Math.max(1, Math.round(img.height * k));
        var g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height);
        var url = c.toDataURL("image/jpeg", 0.82), b64 = url.split(",")[1];
        cb(null, { type: "image/jpeg", data: b64, url: url, kb: Math.round(b64.length * 0.75 / 1024) });
      };
      img.src = fr.result;
    };
    fr.readAsDataURL(file);
  }
  function renderPhoto(key, n) {
    var p = st(key).ph[n], el = $(fid(key, n) + "-p"); if (!el) return;
    el.innerHTML = p ? '<img src="' + p.url + '" alt=""><span class="small">' + esc(fmt(T("photoReady"), { kb: nf(p.kb) })) + '</span> <button type="button" class="linkbtn" data-rmphoto="' + esc(n) + '">' + esc(T("photoRm")) + "</button>" : "";
    var b = el.querySelector("[data-rmphoto]"); if (b) b.addEventListener("click", function () { delete st(key).ph[n]; renderPhoto(key, n); });
    var w = el.closest(".fld"); if (w && p) { w.classList.remove("err"); var m = w.querySelector(".emsg"); if (m) m.remove(); }
  }

  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  function validate(key) {
    var s = st(key), v = s.v, errs = {};
    FORMS[key].forEach(function (f) {
      if (f.t === "group" || f.t === "note" || !visible(f, v)) return;
      var x = v[f.n], empty = x === undefined || x === null || x === "" || (Array.isArray(x) && !x.length);
      if (f.t === "geo") {
        var la = v[f.lat], lo = v[f.lon], okg = la !== undefined && la !== "" && lo !== undefined && lo !== "" && isFinite(la) && isFinite(lo) && +la >= 41 && +la <= 84 && +lo >= -142 && +lo <= -52;
        if ((f.req || (la !== undefined && la !== "") || (lo !== undefined && lo !== "")) && !okg) errs[f.n] = T("errGeo"); return;
      }
      if (f.t === "photo") { if (f.req && !s.ph[f.n]) errs[f.n] = T("errReq"); return; }
      if (empty) { if (f.req) errs[f.n] = T("errReq"); return; }
      if (f.t === "int" && !(/^-?\d+$/.test(String(x).trim()) && +x >= f.min && +x <= f.max)) errs[f.n] = fmt(T("errInt"), { a: nf(f.min) });
      if (f.t === "dec" && !(isFinite(x) && String(x).trim() !== "" && +x >= f.min && +x <= f.max)) errs[f.n] = fmt(T("errNum"), { a: nf(f.min), b: nf(f.max) });
      if (f.t === "email" && !EMAIL.test(String(x).trim())) errs[f.n] = T("errEmail");
      if (f.t === "date" && !/^\d{4}-\d{2}-\d{2}$/.test(String(x))) errs[f.n] = T("errDate");
    });
    s.errs = errs; return Object.keys(errs).length === 0;
  }
  function payload(key) {
    var s = st(key), v = s.v, d = {};
    FORMS[key].forEach(function (f) {
      if (f.t === "group" || f.t === "note" || !visible(f, v)) return;
      if (f.t === "geo") { d[f.lat] = Number(v[f.lat]); d[f.lon] = Number(v[f.lon]); if (f.acc && v[f.acc] !== undefined && v[f.acc] !== "") d[f.acc] = Number(v[f.acc]); return; }
      if (f.t === "photo") { if (s.ph[f.n]) d[f.n] = { type: s.ph[f.n].type, data: s.ph[f.n].data }; return; }
      var x = v[f.n]; if (x === undefined || x === "" || (Array.isArray(x) && !x.length)) return;
      d[f.n] = f.t === "int" || f.t === "dec" || f.t === "zadoks" ? Number(x) : Array.isArray(x) ? x.slice() : String(x).trim();
    });
    if (key === "iris") { d.start_time = s.start; d.end_time = new Date().toISOString(); d.today_date = todayISO(); }
    var hp = document.querySelector('form.svform[data-form="' + key + '"] input[name="website"]');
    return { form: key, v: VERSION, lang: lang, website: hp ? hp.value : "", data: d };
  }
  function submit(key) {
    var s = st(key), ep = endpoint(FORM_EP[key]);
    s.msg = null;
    if (!validate(key)) { renderFormInto(key); var sum = $("sv-" + key + "-errsum"); if (sum) { sum.setAttribute("tabindex", "-1"); sum.focus(); } return; }
    if (!ep) return;
    if (key === "mb_count") { try { if (s.v.__remember) localStorage.setItem("iris-mb-sitename", String(s.v.SiteNameID).trim()); else localStorage.removeItem("iris-mb-sitename"); } catch (e) { /* ignore */ } }
    var body = JSON.stringify(payload(key));
    s.status = "sending"; renderFormInto(key);
    fetch(ep, { method: "POST", body: body, redirect: "follow" })            // text/plain: a "simple" request, so no CORS pre-flight
      .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
      .then(function (j) {
        if (!j || !j.ok) { var e = new Error(j && j.error === "invalid" ? "invalid: " + (j.fields || []).join(", ") : (j && j.error) || "no reply"); throw e; }
        s.status = "sent"; s.id = j.id; renderFormInto(key);
        var root = $("sv-formbox"); if (root) { root.setAttribute("tabindex", "-1"); root.focus(); }
      })
      .catch(function (e) { s.status = null; s.msg = fmt(T("fail"), { e: e.message || e }); renderFormInto(key); });
  }
  function renderFormInto(key) {
    var box = $("sv-formbox"); if (!box) return;
    dropMaps(function (m) { return box.contains(m.getContainer()); });
    box.innerHTML = formHTML(key); bindForm(key, box);
  }

  /* ------------------------------------------------------------------ maps and charts */
  var ESRI = "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/";
  function mkMap(el, bounds) {
    var m = Lf.map(el, { scrollWheelZoom: false, zoomSnap: 1, minZoom: 3, maxZoom: 10 });
    Lf.tileLayer(ESRI + "World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}", { maxZoom: 10, attribution: "Esri, HERE, Garmin, &copy; OpenStreetMap contributors" }).addTo(m);
    m.createPane("labels"); m.getPane("labels").style.zIndex = 450; m.getPane("labels").style.pointerEvents = "none";
    Lf.tileLayer(ESRI + "World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}", { maxZoom: 10, pane: "labels" }).addTo(m);
    if (bounds) m.fitBounds(bounds); else m.setView([52, -106], 5);
    SV.maps.push(m); return m;
  }
  function dropMaps(pred) { SV.maps = SV.maps.filter(function (m) { if (!pred || pred(m)) { try { m.remove(); } catch (e) { /* gone */ } return false; } return true; }); if (!pred) geoMaps = {}; else Object.keys(geoMaps).forEach(function (k) { if (SV.maps.indexOf(geoMaps[k].map) < 0) delete geoMaps[k]; }); }
  function hexBounds(ids) { var pts = []; ids.forEach(function (h) { pts = pts.concat(HX.poly(h)); }); return pts.length ? Lf.latLngBounds(pts).pad(0.02) : null; }
  var hexStyle = function (fill, dashed) { return dashed ? { color: "#9a988f", weight: 1.2, dashArray: "3 3", fillOpacity: 0, opacity: 0.9 } : { color: "#ffffff", weight: 1.5, fillColor: fill, fillOpacity: 0.88, opacity: 1 }; };
  var classOf = function (v, br) { var i = 0; while (i < br.length && v > br[i]) i++; return i; };
  var SEASON = { breaks: [50, 250, 500, 1000, 2500], colors: ["#9ec5f4", "#6da7ec", "#3987e5", "#256abf", "#184f95", "#0d366b"],
    en: ["0–50", "51–250", "251–500", "501–1,000", "1,001–2,500", "More than 2,500"], fr: ["0 à 50", "51 à 250", "251 à 500", "501 à 1 000", "1 001 à 2 500", "Plus de 2 500"] };
  var WEEK = { breaks: [10, 50, 100, 250], colors: ["#9ec5f4", "#5598e7", "#256abf", "#184f95", "#0d366b"], zero: "#dcdad3",
    en: ["1–10", "11–50", "51–100", "101–250", "More than 250"], fr: ["1 à 10", "11 à 50", "51 à 100", "101 à 250", "Plus de 250"] };
  var IRISC = { breaks: [1, 3, 6], colors: ["#C7E9C0", "#74C476", "#31A354", "#006D2C"], en: ["1", "2–3", "4–6", "7 or more"], fr: ["1", "2 ou 3", "4 à 6", "7 ou plus"] };
  function legendHTML(title, sc, extra) {
    var h = '<div class="legend-row svleg" aria-label="' + esc(title) + '"><b>' + esc(title) + "</b>";
    (extra || []).forEach(function (x) { h += '<span><i class="sw' + (x.dashed ? " nodata" : "") + '" style="' + (x.dashed ? "" : "background:" + x.c) + '"></i>' + esc(x.l) + "</span>"; });
    sc.colors.forEach(function (c, i) { h += '<span><i class="sw" style="background:' + c + '"></i>' + esc(sc[lang][i]) + "</span>"; });
    return h + "</div>";
  }
  function hbars(rows, title) {
    if (!rows.length) return "";
    var W = 500, lh = 26, pl = 200, pr = 56, H = rows.length * lh + 6, mx = Math.max.apply(null, rows.map(function (r) { return r.v; })) || 1, h = "";
    h += '<svg class="svbar" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(title) + '">';
    rows.forEach(function (r, i) {
      var y = i * lh + 3, w = Math.max(2, (W - pl - pr) * r.v / mx);
      h += '<g data-tip="' + esc(r.tip || (r.label + ": " + r.vs)) + '"><rect x="0" y="' + y + '" width="' + W + '" height="' + lh + '" fill="transparent"/>' +
        '<text x="' + (pl - 10) + '" y="' + (y + lh / 2) + '" text-anchor="end" dominant-baseline="central" class="bl">' + esc(r.label) + "</text>" +
        '<rect x="' + pl + '" y="' + (y + 6) + '" width="' + w.toFixed(1) + '" height="' + (lh - 12) + '" rx="3" fill="' + (r.c || "#2E6B34") + '"/>' +
        '<text x="' + (pl + w + 6).toFixed(1) + '" y="' + (y + lh / 2) + '" dominant-baseline="central" class="bv">' + esc(r.vs) + "</text></g>";
    });
    return h + "</svg>";
  }
  function tableHTML(head, rows, numCols) {
    var h = '<details class="tablev"><summary>' + esc(T("showTable")) + "</summary><table><thead><tr>" + head.map(function (x) { return "<th>" + esc(x) + "</th>"; }).join("") + "</tr></thead><tbody>";
    rows.forEach(function (r) { h += "<tr>" + r.map(function (x, i) { return "<td" + ((numCols || []).indexOf(i) >= 0 ? ' class="n"' : "") + ">" + esc(x) + "</td>"; }).join("") + "</tr>"; });
    return h + "</tbody></table></details>";
  }
  function csvDownload(name, rows) {
    var csv = "\ufeff" + rows.map(function (r) { return r.map(function (x) { var s = x === null || x === undefined ? "" : String(x); return /[",\n;]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; }).join(","); }).join("\r\n");
    var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" })); a.download = name;
    document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
    return csv;
  }
  function kpis(items) { return '<div class="kpis svk">' + items.map(function (k) { return '<div class="kpi"><div class="v">' + esc(k[0]) + '</div><div class="l">' + esc(k[1]) + "</div></div>"; }).join("") + "</div>"; }
  function seg(id, opts, cur) {
    return '<div class="seg svseg" role="radiogroup" id="' + id + '">' + opts.map(function (o) { return '<button type="button" role="radio" data-v="' + esc(o[0]) + '" aria-checked="' + (o[0] === cur) + '"' + (o[2] ? " disabled" : "") + ">" + esc(o[1]) + "</button>"; }).join("") + "</div>";
  }

  /* ------------------------------------------------------------------ IRIS results */
  var irisLive = {}, mbLive = {};
  function liveYear() { return new Date().getFullYear(); }
  function irisResHTML() {
    var y = liveYear(), ep = endpoint("iris");
    var h = "<h2>" + esc(T("irisResTitle")) + '</h2><p class="lede">' + esc(T("irisResLede")) + "</p>";
    h += seg("svIrisSrc", [["2026", T("src2026Iris")], ["live", fmt(T("srcLive"), { y: y }), !ep]], SV.irisSrc);
    if (!ep) h += '<p class="small">' + esc(T("srcLiveOff")) + "</p>";
    return h + '<div id="svIrisBody"></div>';
  }
  function irisBody() {
    var box = $("svIrisBody"); if (!box) return;
    dropMaps(function (m) { return box.contains(m.getContainer()); });
    if (SV.irisSrc === "live") {
      var y = liveYear(), c = irisLive[y];
      if (!c) { box.innerHTML = '<p class="small" role="status">' + esc(T("loading")) + "</p>"; loadLive("iris", y, function () { irisBody(); }); return; }
      if (c.error) { box.innerHTML = '<div class="note warn">' + esc(fmt(T("loadErr"), { e: c.error })) + "</div>"; return; }
      if (!c.data.n) { box.innerHTML = '<p class="small">' + esc(fmt(T("none"), { y: y })) + "</p>"; return; }
      return irisDraw(box, c.data, fmt(T("irisCaveLive"), { y: y }), "iris_web_" + y);
    }
    irisDraw(box, I26, fmt(T("irisCave2026"), { a: dlong(I26.first), b: dlong(I26.last) }), "iris_survey123_2026");
  }
  function irisDraw(box, R, caveat, fname) {
    var hexIds = Object.keys(R.hex || {}), byP = R.by.pest_species || {}, h = "";
    var benYes = (R.by.beneficials_seen || {}).yes || 0;
    h += kpis([[nf(R.n), T("kReports")], [dshort(R.first) + " – " + dshort(R.last), T("kDates")], [nf(hexIds.length), T("kHex")], [nf(benYes), T("kBen")]]);
    h += '<div class="note">' + esc(caveat) + "</div>";
    var pests = Object.keys(byP).sort(function (a, b) { return byP[b] - byP[a] || a.localeCompare(b); });
    if (SV.irisPest !== "all" && pests.indexOf(SV.irisPest) < 0) SV.irisPest = "all";
    h += "<h3>" + esc(T("mapIris")) + '</h3><label class="lbl inline" for="svIrisPest">' + esc(T("pestSel")) + '</label> <select id="svIrisPest" class="inl"><option value="all">' + esc(T("allPests")) + "</option>" +
      pests.map(function (p) { return '<option value="' + esc(p) + '"' + (SV.irisPest === p ? " selected" : "") + ">" + esc(chLabel("pest_species", p)) + " (" + nf(byP[p]) + ")</option>"; }).join("") + "</select>";
    h += '<div class="svmap" id="svIrisMap" role="application" aria-label="' + esc(T("mapIris")) + '"></div>' + legendHTML(T("legIris"), IRISC);
    function bars(obj, list, title) {
      var rows = Object.keys(obj).sort(function (a, b) { return obj[b] - obj[a] || a.localeCompare(b); }).map(function (k) { return { label: chLabel(list, k), v: obj[k], vs: nf(obj[k]) }; });
      return "<h3>" + esc(title) + '</h3><div class="chartbox">' + hbars(rows, title) + "</div>" + tableHTML([T("thCat"), T("thN")], rows.map(function (r) { return [r.label, r.vs]; }), [1]);
    }
    h += '<div class="svgrid"><div>' + bars(byP, "pest_species", T("chPest")) + "</div><div>" + bars(R.by.crop_type || {}, "crop_type", T("chCrop")) + "</div>";
    h += "<div>" + bars(R.ben || {}, "beneficial_type", T("chBen")) + "</div>";
    var mrows = Object.keys(R.month || {}).sort().map(function (k) { return { label: T("months")[+k.slice(5, 7) - 1] + " " + k.slice(0, 4), v: R.month[k], vs: nf(R.month[k]) }; });
    h += "<div><h3>" + esc(T("chMonth")) + '</h3><div class="chartbox">' + hbars(mrows, T("chMonth")) + "</div>" + tableHTML([T("thCat"), T("thN")], mrows.map(function (r) { return [r.label, r.vs]; }), [1]) + "</div></div>";
    h += '<div class="btnrow"><button type="button" class="sec fm" id="svIrisCsv">' + esc(T("download")) + "</button></div>";
    box.innerHTML = h;
    var m = mkMap($("svIrisMap"), hexBounds(hexIds)), lay = Lf.layerGroup().addTo(m);
    function paint() {
      lay.clearLayers();
      hexIds.forEach(function (id) {
        var c = R.hex[id], n = SV.irisPest === "all" ? Object.keys(c).reduce(function (a, k) { return a + c[k]; }, 0) : (c[SV.irisPest] || 0);
        if (!n) return;
        var tip = "<b>" + esc(fmt(T("hexTipIris"), { n: nf(n) })) + "</b>" + Object.keys(c).sort(function (a, b) { return c[b] - c[a]; }).map(function (k) { return "<br>" + esc(chLabel("pest_species", k)) + ": " + nf(c[k]); }).join("");
        var p = Lf.polygon(HX.poly(id), hexStyle(IRISC.colors[classOf(n, IRISC.breaks)])).bindTooltip(tip, { sticky: true, direction: "top", className: "hx" });
        p.on("mouseover", function () { p.setStyle({ weight: 3, color: "#0b0b0b" }); }).on("mouseout", function () { p.setStyle({ weight: 1.5, color: "#ffffff" }); });
        lay.addLayer(p);
      });
    }
    paint();
    $("svIrisPest").addEventListener("change", function () { SV.irisPest = this.value; paint(); });
    $("svIrisCsv").addEventListener("click", function () { csvDownload(fname + "_summary.csv", irisCsvRows(R)); });
  }
  function irisCsvRows(R) {
    var rows = [["table", "category", "label_en", "label_fr", "count", "hex_centre_lat", "hex_centre_lon"]];
    function lab(list, k, l) { var r = (CH[list] || []).filter(function (c) { return c[0] === k; })[0]; return r ? r[l] : k; }
    [["pest_species", "pest_species"], ["crop_type", "crop_type"], ["growth_stage", "growth_stage"], ["sampling_method", "sampling_method"], ["population_level", "density_level"], ["damage_level", "severity"], ["beneficials_seen", "yes_no"], ["beneficial_amount", "abundance"]].forEach(function (t) {
      var o = R.by[t[0]] || {}; Object.keys(o).sort().forEach(function (k) { rows.push([t[0], k, lab(t[1], k, 1), lab(t[1], k, 2), o[k], "", ""]); });
    });
    Object.keys(R.ben || {}).sort().forEach(function (k) { rows.push(["beneficial_types", k, lab("beneficial_type", k, 1), lab("beneficial_type", k, 2), R.ben[k], "", ""]); });
    Object.keys(R.month || {}).sort().forEach(function (k) { rows.push(["month", k, "", "", R.month[k], "", ""]); });
    Object.keys(R.hex || {}).sort().forEach(function (id) { var c = HX.center(id); Object.keys(R.hex[id]).sort().forEach(function (k) { rows.push(["hexagon_50km:" + id, k, lab("pest_species", k, 1), lab("pest_species", k, 2), R.hex[id][k], c[0].toFixed(4), c[1].toFixed(4)]); }); });
    return rows;
  }

  /* ------------------------------------------------------------------ Midgebusters results */
  function mbResHTML() {
    var y = liveYear(), ep = endpoint("mb");
    var h = "<h2>" + esc(T("mbResTitle")) + '</h2><p class="lede">' + T("mbResLede") + "</p>";  // trusted constant text with <i> for scientific names
    h += seg("svMbSrc", [["2026", T("src2026Mb")], ["live", fmt(T("srcLive"), { y: y }), !ep]], SV.mbSrc);
    if (!ep) h += '<p class="small">' + esc(T("srcLiveOff")) + "</p>";
    return h + '<div id="svMbBody"></div>';
  }
  function mbBody() {
    var box = $("svMbBody"); if (!box) return;
    dropMaps(function (m) { return box.contains(m.getContainer()); });
    if (SV.mbSrc === "live") {
      var y = liveYear(), c = mbLive[y];
      if (!c) { box.innerHTML = '<p class="small" role="status">' + esc(T("loading")) + "</p>"; loadLive("mb", y, function () { mbBody(); }); return; }
      if (c.error) { box.innerHTML = '<div class="note warn">' + esc(fmt(T("loadErr"), { e: c.error })) + "</div>"; return; }
      if (!c.data.meta.checks) { box.innerHTML = '<p class="small">' + esc(fmt(T("none"), { y: y })) + "</p>"; return; }
      return mbDraw(box, c.data, false, y);
    }
    mbDraw(box, MID, true, 2026);
  }
  function mbDraw(box, R, final, year) {
    var M = R.meta, h = "";
    h += kpis([[nf(M.traps), T("kTraps")], [nf(M.checks), T("kChecks")], [nf(M.midge), T("kMidge")], [dshort(M.first) + " – " + dshort(M.last), T("kPeriod")]]);
    if (final) h += "<p>" + esc(fmt(T("mbGlance"), { t: nf(M.traps), c: nf(M.checks), a: dshort(M.first), b: dshort(M.last), m: nf(M.midge) })) + "</p>";
    else h += '<div class="note">' + esc(fmt(T("mbLiveNote"), { y: year, u: nf(M.unmatched || 0) })) + "</div>";
    h += "<h3>" + esc(T("mapSeason")) + '</h3><div class="svmap" id="svMbSeason" role="application" aria-label="' + esc(T("mapSeason")) + '"></div>' + legendHTML(T("legSeason"), SEASON);
    var weeks = [];
    if (R.weekly) {
      weeks = R.weekly.map(function (r) { return r.w; }).filter(function (w, i, a) { return a.indexOf(w) === i; }).sort();
      if (SV.mbWeek === null || SV.mbWeek >= weeks.length) { var pk = R.network.reduce(function (a, b) { return b.m > a.m ? b : a; }); SV.mbWeek = Math.max(0, weeks.indexOf(pk.w)); }
      h += "<h3>" + esc(T("mapWeek")) + '</h3><div class="wkrow"><label for="svWk">' + esc(T("weekSl")) + '</label> <input type="range" id="svWk" min="0" max="' + (weeks.length - 1) + '" value="' + SV.mbWeek + '"> <output id="svWkLab"></output></div>' +
        '<div class="svmap" id="svMbWeek" role="application" aria-label="' + esc(T("mapWeek")) + '"></div>' + legendHTML(T("legWeek"), WEEK, [{ dashed: 1, l: T("legNoCheck") }, { c: WEEK.zero, l: T("legZero") }]);
    }
    var nrows = R.network.map(function (r) { return { label: weekOf(r.w), v: r.m, vs: nf(r.m, 0), c: "#3987e5", tip: weekOf(r.w) + ": " + nf(r.m, 1) + " · " + nf(r.r) + " " + T("kTraps") + (r.z !== null && r.z !== undefined ? " · Zadoks " + r.z : "") }; });
    h += '<div class="svgrid"><div><h3>' + esc(T("chNet")) + '</h3><div class="chartbox">' + hbars(nrows, T("chNet")) + "</div>" +
      tableHTML([T("thWeek"), T("thTraps"), T("thTotal"), T("thMean"), T("thZ")], R.network.map(function (r) { return [weekOf(r.w), nf(r.r), nf(r.t), nf(r.m, 1), r.z === null || r.z === undefined ? "–" : nf(r.z)]; }), [1, 2, 3, 4]) + "</div>";
    var srows = R.stage.map(function (r) { return { label: T("stages")[r.s], v: r.p, vs: nf(r.p, 1) + " %", c: "#3987e5" }; });
    h += "<div><h3>" + esc(T("chStage")) + '</h3><div class="chartbox">' + hbars(srows, T("chStage")) + "</div>" +
      tableHTML([T("thStage"), T("thTotal"), T("thShare")], R.stage.map(function (r) { return [T("stages")[r.s], nf(r.n), nf(r.p, 1) + " %"]; }), [1, 2]) + "</div></div>";
    if (final) h += "<h3>" + esc(T("mbAbout")) + "</h3><ul>" + T("mbAboutList").map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + '</ul><p class="small">' + esc(T("mbCredit")) + "</p>";
    h += '<div class="btnrow"><button type="button" class="sec fm" id="svMbCsv">' + esc(T("download")) + "</button></div>";
    box.innerHTML = h;
    var ids = R.season.map(function (r) { return r.h; }), m1 = mkMap($("svMbSeason"), hexBounds(ids));
    R.season.forEach(function (r) {
      var tip = fmt(T("hexTipMb"), { n: nf(r.n), m: nf(r.mean), f: r.first ? dshort(r.first) : "–" }) + (r.peak ? fmt(T("hexTipPeak"), { p: weekOf(r.peak) }) : "");
      var p = Lf.polygon(HX.poly(r.h), hexStyle(SEASON.colors[classOf(r.mean, SEASON.breaks)])).bindTooltip(tip, { sticky: true, direction: "top", className: "hx" }).addTo(m1);
      p.on("mouseover", function () { p.setStyle({ weight: 3, color: "#0b0b0b" }); }).on("mouseout", function () { p.setStyle({ weight: 1.5, color: "#ffffff" }); });
    });
    if (R.weekly) {
      var m2 = mkMap($("svMbWeek"), hexBounds(ids)), byW = {}, nT = {}, polys = {};
      R.weekly.forEach(function (r) { (byW[r.w] = byW[r.w] || {})[r.h] = r; });
      R.season.forEach(function (r) { nT[r.h] = r.n; });
      ids.forEach(function (id) {
        var p = Lf.polygon(HX.poly(id), hexStyle("#ccc")).addTo(m2);
        p.bindTooltip(function () { var r = byW[weeks[SV.mbWeek]][id], w = weekOf(weeks[SV.mbWeek]);
          return r && r.r ? fmt(T("hexTipWk"), { w: w, r: nf(r.r), n: nf(nT[id]), m: nf(r.m, 0) }) : fmt(T("hexTipWkNo"), { w: w }); }, { sticky: true, direction: "top", className: "hx" });
        p.on("mouseover", function () { p.setStyle({ weight: 3, color: "#0b0b0b" }); }).on("mouseout", function () { paintWeek(); });
        polys[id] = p;
      });
      var paintWeek = function () {
        var wk = byW[weeks[SV.mbWeek]] || {};
        ids.forEach(function (id) { var r = wk[id]; polys[id].setStyle(!r || r.r === 0 ? hexStyle(null, true) : hexStyle(r.m === 0 ? WEEK.zero : WEEK.colors[classOf(r.m, WEEK.breaks)])); });
        $("svWkLab").textContent = weekOf(weeks[SV.mbWeek]);
      };
      paintWeek();
      $("svWk").addEventListener("input", function () { SV.mbWeek = +this.value; paintWeek(); });
    }
    $("svMbCsv").addEventListener("click", function () { csvDownload("midgebusters_" + year + "_summary.csv", mbCsvRows(R)); });
  }
  function mbCsvRows(R) {
    var rows = [["table", "key", "n_traps_or_checks", "midge_total", "mean_per_trap", "share_pct", "median_zadoks", "first_capture", "hex_centre_lat", "hex_centre_lon"]];
    R.network.forEach(function (r) { rows.push(["week", r.w, r.r, r.t, r.m, "", r.z === null || r.z === undefined ? "" : r.z, "", "", ""]); });
    R.stage.forEach(function (r) { rows.push(["crop_stage", r.s, r.k === undefined ? "" : r.k, r.n, "", r.p, "", "", "", ""]); });
    R.season.forEach(function (r) { var c = HX.center(r.h); rows.push(["hexagon_50km", r.h, r.n, "", r.mean, "", r.pz === undefined || r.pz === null ? "" : r.pz, r.first || "", c[0].toFixed(4), c[1].toFixed(4)]); });
    return rows;
  }
  function loadLive(form, y, done) {
    var ep = endpoint(form), cache = form === "iris" ? irisLive : mbLive;
    fetch(ep + (ep.indexOf("?") >= 0 ? "&" : "?") + "action=results&form=" + form + "&year=" + y)
      .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
      .then(function (j) { if (!j || !j.ok) throw new Error((j && j.error) || "no reply"); cache[y] = { data: j.result }; done(); })
      .catch(function (e) { cache[y] = { error: e.message || String(e) }; done(); });
  }

  /* ------------------------------------------------------------------ page shell */
  function render() {
    var root = $("svRoot"); if (!root) return;
    dropMaps();
    var h = "<h1>" + esc(T("title")) + '</h1><p class="lede">' + esc(T("lede")) + "</p>";
    h += '<nav class="svnav" aria-label="' + esc(T("title")) + '">' + PAGES.map(function (p) { return '<button type="button" data-sv="' + p + '" aria-current="' + (SV.page === p ? "page" : "false") + '">' + esc(T("nav")[p]) + "</button>"; }).join("") + "</nav>";
    h += '<p class="small svcontact">' + T("contact") + "</p>";
    if (SV.page === "iris") {
      var ep = endpoint("iris");
      h += "<h2>" + esc(T("nav").iris) + "</h2>";
      h += ep ? '<div class="note ok">' + esc(T("openNote")) + "</div>" : '<div class="note warn">' + esc(T("closedIris")) + '<a href="' + esc(CFG.survey123 || "https://arcg.is/arbz90") + '" target="_blank" rel="noopener">' + esc(CFG.survey123 || "https://arcg.is/arbz90") + "</a></div>";
      h += '<div id="sv-formbox" class="svbox"></div>';
    } else if (SV.page === "mb") {
      var ep2 = endpoint("mb");
      h += "<h2>" + esc(T("nav").mb) + "</h2>" + (ep2 ? '<div class="note ok">' + esc(T("openNote")) + "</div>" : '<div class="note warn">' + esc(T("closedMb")) + "</div>");
      h += '<details class="svhow"><summary>' + esc(T("mbHow")) + "</summary><ul>" + T("mbHowList").map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul><p>" + esc(T("mbVideos")) +
        '<a href="https://youtu.be/IC-PNMOxaDY" target="_blank" rel="noopener">' + esc(T("vid1")) + '</a> · <a href="https://youtube.com/shorts/Pop-F7YSENs" target="_blank" rel="noopener">' + esc(T("vid2")) + "</a></p></details>";
      h += seg("svMbForm", [["site", T("mbSite")], ["count", T("mbCount")]], SV.mbForm);
      h += '<p class="small">' + esc(T(SV.mbForm === "site" ? "mbSiteIntro" : "mbCountIntro")) + '</p><div id="sv-formbox" class="svbox"></div>';
    } else if (SV.page === "irisres") h += irisResHTML();
    else h += mbResHTML();
    root.innerHTML = h;
    root.querySelectorAll("[data-sv]").forEach(function (b) { b.addEventListener("click", function () { go(b.getAttribute("data-sv")); }); });
    if (SV.page === "iris") renderFormInto("iris");
    if (SV.page === "mb") { renderFormInto(SV.mbForm === "site" ? "mb_site" : "mb_count"); segBind("svMbForm", function (v) { SV.mbForm = v; render(); }); }
    if (SV.page === "irisres") { segBind("svIrisSrc", function (v) { SV.irisSrc = v; irisBody(); }); irisBody(); }
    if (SV.page === "mbres") { segBind("svMbSrc", function (v) { SV.mbSrc = v; mbBody(); }); mbBody(); }
    SV.rendered = lang;
  }
  function segBind(id, cb) {
    var g = $(id); if (!g) return;
    g.querySelectorAll("button").forEach(function (b) { b.addEventListener("click", function () {
      g.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-checked", x === b); }); cb(b.getAttribute("data-v")); }); });
  }
  function go(p) {
    if (PAGES.indexOf(p) < 0) return;
    SV.page = p;
    var q = new URLSearchParams(location.search); q.set("sv", p); history.replaceState(null, "", "?" + q.toString() + location.hash);
    render(); var r = $("svRoot"); if (r && r.scrollIntoView) r.scrollIntoView({ block: "start" });
  }
  // hover tooltip for chart bars
  var tipEl = null;
  document.addEventListener("mousemove", function (e) {
    var g = e.target && e.target.closest ? e.target.closest("#svRoot [data-tip]") : null;
    if (!tipEl) { tipEl = document.createElement("div"); tipEl.className = "tip"; tipEl.setAttribute("role", "tooltip"); tipEl.hidden = true; document.body.appendChild(tipEl); }
    if (!g) { tipEl.hidden = true; return; }
    tipEl.textContent = g.getAttribute("data-tip"); tipEl.hidden = false;
    var x = e.clientX + 14, y = e.clientY + 14; if (x + tipEl.offsetWidth > innerWidth - 8) x = e.clientX - tipEl.offsetWidth - 14;
    tipEl.style.left = x + "px"; tipEl.style.top = y + "px";
  });

  // My farm "Report a pest" button: opens the IRIS form on the Surveys tab (nothing from My farm is passed to it)
  var fmRep = $("fmReport");
  if (fmRep) fmRep.addEventListener("click", function () { if (window.IRIS_APP) window.IRIS_APP.selectTab("surveys"); go("iris"); });

  window.IRIS_SURVEYS = {
    show: function () { if (SV.rendered !== lang || !$("svRoot").firstChild) render(); setTimeout(function () { SV.maps.forEach(function (m) { m.invalidateSize(); }); }, 0); },
    setLang: function (l) { lang = l === "fr" ? "fr" : "en"; var v = $("view-surveys"); if (v && !v.hidden) render(); else SV.rendered = null; },
    go: go, state: SV, forms: ST, FORMS: FORMS, CH: CH, ZAD: ZAD, hex: HX, validate: validate, payload: payload, submit: submit, irisCsvRows: irisCsvRows, mbCsvRows: mbCsvRows, endpoint: endpoint, cfg: CFG, TX: TX
  };
})();
