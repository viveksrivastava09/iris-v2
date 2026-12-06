/* IRIS SDM v2 – interface text, English and French.
   French is a working draft and must be reviewed by AAFC Translation Services before public release. */
window.IRIS_I18N = {
en: {
  skip: "Skip to content",
  ribbon: "Prototype v2 for discussion. Preliminary results awaiting species-by-species evaluation in 2027; not an official Government of Canada product.",
  tagline: "Insect Risk Intelligence System · Establishment risk, spread and crop impact (v2 prototype)",
  tabMap: "Map", tabSpread: "Spread & crop impact", tabCompare: "Compare all", tabEval: "Evaluation year 2027", tabAbout: "About v2",
  chooseInsect: "Choose an insect", chooseLayer: "Map layer", choosePeriod: "Period",
  layRisk: "Establishment risk", layClim: "Climate only (v1)", layHost: "Host crop",
  perCur: "Current", perFut: "2050s",
  opacity: "Opacity", showExcl: "Show why climate-suitable land is excluded", showNovel: "Show novel-climate areas (model extrapolation)",
  clickHint: "Click the map for values at that location.",
  pests: "Pests", bens: "Beneficial insects", pest: "Pest", ben: "Beneficial", migrant: "Migrant",
  conf: {High: "High confidence (climate model)", Moderate: "Moderate confidence (climate model)", Low: "Low confidence (climate model)"},
  confShort: {High: "High", Moderate: "Moderate", Low: "Low"},
  kRisk: "of the Prairie farm zone at establishment risk now", kRiskF: "of the Prairie farm zone at establishment risk in the 2050s", kClim: "climate only (v1): {p}%",
  kHost: "of host crop in the risk area now", kHostF: "of host crop in the risk area in the 2050s",
  hWhat: "What v2 adds to the climate model", hBio: "Biology used", hValid: "Climate model performance (v1)",
  removed: "Climate-suitable land in Canada (map area) removed: {nohost} km² without the host crop, {cool} km² with too few degree-days{prey}.",
  removedPrey: ", {p} km² without aphid prey habitat",
  climVsRisk: "Climate-suitable: {a} km² → establishment risk: {b} km² (Canadian part of the map).",
  hostRow: "Host crops", ddRow: "Degree-day requirement", ddNone: "Not yet parameterized (2027 evaluation)", spreadRow: "Spread rate",
  spreadPub: "{r} km/yr (published)", spreadPh: "No published rate; tool default {r} km/yr is a placeholder",
  spreadNA: "Not applicable", preyRow: "Biotic requirement", preyTxt: "Aphid prey habitat (English grain, bird cherry-oat, pea or cereal grass aphid at risk in the cell)",
  ddFmt: "{req} degree-days above {base} °C{upper} ({what})", ddUpper: " (upper cut-off {u} °C)",
  migrantNote: "Migrant: populations arrive each year on winds from the south. The map shows where arriving insects find host crops and suitable conditions, not where they overwinter.",
  aucRow: "AUC (spatial cross-validation)", cbiRow: "Boyce index", recRow: "Occurrence records (North America)",
  legRisk: "Establishment risk", riskCls: ["", "Low", "Moderate", "High"],
  exclCls: ["Suitable climate, no host crop", "Host crop present, too few degree-days", "No aphid-prey habitat"],
  legClim: "Climatic suitability (v1)", climCls: ["Unsuitable", "Low", "Moderate", "High"], legNovel: "Novel climate (extrapolation)",
  legHost: "Host crop area (% of cell)", hostCls: ["1–5%", "5–15%", "15–30%", "≥ 30%"],
  legSub: {cur: "Current climate (1970–2000)", fut: "2041–2060, SSP2-4.5, mean of 6 climate models"},
  legCanada: "Host-crop data cover Canada only; U.S. areas are blank in the risk and host layers.",
  popTitle: "At this location (10′ cell, ≈ 15 km)", popClim: "Climate suitability (v1)", popRisk: "Establishment risk (v2)",
  popHost: "Host crop in cell", popDD: "Degree-days above {b} °C", popNeeds: "needs {r}", popNone: "No data here (outside land area).",
  popOutside: "Outside Canada: no host-crop data.", popNoRisk: "Not climatically suitable",
  // spread
  spTitle: "Spread and crop-impact simulator",
  spIntro: "Simulates a pest establishing at one point and spreading at a constant rate through land where it can establish. It reports how much host-crop area would be reached each year.",
  spPlace: "Place introduction point", spPlacing: "Click the map to place the introduction point…", spClear: "Clear",
  spBasis: "Where can it establish?", spBasisRisk: "Establishment risk (climate model + host crop + degree-days)", spBasisHost: "Host crop + degree-days only (ignores the climate model)",
  spBasisAuto: "The climate model covers less than 20% of this insect’s host-crop area, so the host + degree-day basis is selected by default. Switch to compare.",
  spRate: "Spread rate (km per year)", spYears: "Years to simulate", spPeriod: "Climate period follows the map (Current or 2050s).",
  spRatePub: "Default from published spread: {src}", spRatePh: "Placeholder default ({r} km/yr): no published rate yet – to be set in the 2027 evaluation.",
  spNoPoint: "Choose “Place introduction point”, then click inside the coloured area.",
  spNotEst: "This location cannot support establishment under the selected basis (no host crop, too cool or unsuitable climate within ≈ 40 km). Click inside the coloured area.",
  spSnapped: "Moved to the nearest cell where establishment is possible ({d} km away).",
  spMigrant: "{name} is a migrant that arrives on winds each year, so spread from one point does not apply. Each season, host crops in the establishment-risk area can be exposed: {a} ({p}% of the host-crop area in the Canadian part of the map).",
  spBen: "Spread and crop-impact simulation applies to pests. For beneficial insects, use the Map tab to see where they can establish within cropland with aphid prey.",
  spAfter: "After {y} years", spReached: "Area reached", spCrop: "Host crop reached", spShare: "of host-crop area on the map",
  spChartTitle: "Host-crop area reached by year", spChartY: "Thousand hectares", spChartX: "Years after introduction",
  spTable: "Show as a table", spThYear: "Year", spThArea: "Area reached (km²)", spThCrop: "Host crop reached (thousand ha)", spThPct: "% of host crop on map",
  spLegend: "Year of arrival", spAssump: "Assumptions: constant spread rate; movement only through cells where establishment is possible, with jumps across gaps of up to ≈ 40 km; host crops fixed at 2023–2025 areas; no control measures; Canada only (U.S. spread not modelled). Results are scenarios for planning, not forecasts.",
  ha: "ha", acres: "acres", thHa: "thousand ha", mHa: "million ha", mAc: "million acres",
  // compare
  cmpTitle: "Climate alone vs. establishment risk in the Prairie farm zone",
  cmpLede: "Share of the Prairie agricultural zone (Alberta, Saskatchewan and Manitoba cells with ≥ 10% cropland) rated suitable by the climate model alone (v1) and at establishment risk once host crops, degree-days and, for beneficials, aphid prey are required (v2). Current climate. Click a row to open that insect on the map.",
  cmpClim: "Climate only (v1)", cmpRisk: "Establishment risk (v2)", cmpAxis: "% of Prairie agricultural zone",
  cmpNote: "Most of the Prairie farm zone grows the host crops, so the difference there is small; v2 mainly removes non-farm land such as coastal British Columbia and the boreal forest (see the map).",
  showTable: "Show as a table",
  thInsect: "Insect", thGroup: "Group", thClim: "Climate only (%)", thRisk: "Establishment risk (%)", thRiskF: "Risk 2050s (%)", thHost: "Host crop at risk (thousand ha)", thConf: "Climate-model confidence",
  // evaluation
  evTitle: "Species-by-species evaluation year (2027)",
  evLede: "The maps in this prototype are preliminary. During 2027 each model will be evaluated and tuned one species at a time with the project entomologists, then validated against Prairie survey and trap data. Track progress below: statuses start from what the current evidence shows and can be edited; edits are saved in this browser only – export them to share.",
  evSchedule: "Proposed schedule", evMonth: "Month", evSpecies: "Species", evFocus: "Focus",
  evChecklist: "Evaluation checklist", evNotes: "Notes", evExportCsv: "Export CSV", evExportJson: "Export JSON", evImport: "Import JSON", evReset: "Reset to automatic statuses",
  evResetQ: "Discard all edits saved in this browser and restore the automatic statuses?", evSaved: "Saved in this browser.", evImported: "Imported.", evBadFile: "That file could not be read as an IRIS evaluation export.",
  evParams: "Biological parameters and sources", evThHost: "Host crops", evThDD: "Degree-days", evThSrc: "Source", evThSpread: "Spread rate", evThMig: "Migrant",
  evAutoTip: "Automatic status: {why}", evProgress: "{done} of {total} steps done · {attn} need attention",
  st: {todo: "Not started", prog: "In progress", done: "Done", attn: "Needs attention", na: "Not applicable"},
  steps: {data: "Occurrence data audit", preds: "Predictors & calibration", bio: "Biological parameters", host: "Host & biotic layers", expert: "Expert review", valid: "Independent validation", spread: "Spread parameters", final: "Final maps"},
  stepsX: {data: "Add Prairie survey, trap and Survey123 records; remove misidentified or imprecise records.", preds: "Review variables (e.g. snow-insulated winter temperature), bias correction and calibration area.", bio: "Degree-days, cold and heat limits, diapause and moisture needs from literature and experts.", host: "Check host crops, alternative hosts, prey and the host-presence threshold (1% of cell).", expert: "Review maps with project entomologists.", valid: "Test against independent Prairie data not used for fitting.", spread: "Set dispersal rate and barriers; confirm with historical spread where known.", final: "Publish validated maps and update the tool."},
  why: {lowConf: "low-confidence climate model", prFail: "most known Prairie records predicted unsuitable", fewNA: "fewer than 30 North American records", novel: "≥ 5% of the farm zone has novel 2050s climate", ddDone: "degree-day threshold taken from the literature", ddTodo: "no degree-day parameters yet", hostDraft: "draft host-crop layer added in v2", midge: "Midgebusters trap sites used for an aggregate check", pubRate: "published spread rate available", noRate: "no published spread rate", migr: "migrant – point spread not applicable", benef: "beneficial – spread not modelled", none: "no evidence yet"},
  months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  sched: [
    ["OWBM,CLB", "Proposal pests with Prairie monitoring data (Midgebusters, cereal surveys)"],
    ["CFB,SFB", "Canola flea beetles – Prairie survey data, overwintering"],
    ["EGA,BCOA", "Cereal aphids – degree-days, migration, host phenology"],
    ["PEA,LYG", "Pulse and canola pests – host crop definitions"],
    ["ALH", "Aster leafhopper – migrant arrival and aster yellows"],
    ["BAW,CSW", "Bertha armyworm and cabbage seedpod weevil – pheromone trap data, spread rates"],
    ["DBM,CGA", "Diamondback moth (migrant) and cereal grass aphid (few records)"],
    ["C7,ADB,HAX", "Lady beetles (introduced and native)"],
    ["HCO,H13", "Native lady beetles"],
    ["SYR,CHR", "Hoverflies and lacewings – group-level taxa"],
    ["NAB,ORI", "Damsel bugs and minute pirate bugs – group-level taxa"],
    ["", "Spread runs and crop-impact scenarios for all pests; final tool and report"]],
  general: "Establishment risk means the climate model rates the cell suitable AND the host crop is grown there AND (where known) there are enough degree-days to complete a generation. It is not a forecast of outbreaks or damage. Use with local scouting and economic thresholds.",
  footer: "IRIS prototype v2 · Agriculture and Agri-Food Canada and University of British Columbia · Funded by the Saskatchewan Agriculture Development Fund and co-funders. Basemap: Esri, HERE, Garmin, © OpenStreetMap contributors. Climate: WorldClim 2.1 (CMIP6). Crops: AAFC Spatial Density of Major Crops; Statistics Canada Table 32-10-0359-01. Occurrences: GBIF and partner surveys.",
  caveat: {
    CGA: "Low confidence: only 78 records, all from the U.S. Pacific Northwest. The climate model covers almost none of the Prairie cereal area; use the host + degree-day basis in the spread tool.",
    OWBM: "Only 7 of the records used are from North America. Prairie Midgebusters data will be added in the 2027 evaluation.",
    CSW: "The climate model (mostly European records) rates almost none of the Prairies suitable, although the weevil is established in southern Alberta and Saskatchewan. The spread tool therefore uses host + degree-days by default, with the published ≈ 55 km/yr spread rate.",
    CLB: "The climate model covers only about 7% of the Prairie cereal area although the beetle occurs in all three Prairie provinces; compare both bases in the spread tool.",
    SYR: "Low confidence for the Prairies: no records in the Prairie farm zone, so Prairie suitability is likely underestimated. Family-level group.",
    CHR: "Family-level group of green lacewings; the model fails the Prairie record check.",
    NAB: "Genus-level group (Nabis spp.).", ORI: "Genus-level group (Orius spp.).",
    DBM: "Diamondback moth arrives on southerly winds each spring; the climate model reflects resident populations, which are rare on the Prairies.",
    ALH: "Aster leafhopper populations on the Prairies are largely migrant.",
    HAX: "Introduced species.", C7: "Introduced species."
  },
  about: `<h1>About IRIS v2</h1>
<p class="lede">Version 2 adds crop and biological knowledge to the IRIS climate models so that maps show where each insect could establish on farmland, how it could spread from a single introduction point, and how much crop area it could reach. All results are preliminary and will be evaluated species by species during 2027.</p>
<h2>Why v2</h2>
<p>The v1 maps used climate alone. Climate can suit an insect where its host crop is not grown – for example, the climate model rated the Vancouver area suitable for orange wheat blossom midge although almost no wheat is grown there. v2 requires the host crop (and other biological conditions) to be present as well.</p>
<h2>How establishment risk is built</h2>
<ol>
<li><b>Climate suitability</b> from the v1 ensemble models (MaxEnt, random forest, GAM; WorldClim 2.1, 5′), classed with the 10th-percentile threshold.</li>
<li><b>Host crops.</b> Each pest is linked to its host crops (e.g. wheat for the midge; canola and mustard for flea beetles, bertha armyworm, diamondback moth and cabbage seedpod weevil; cereals for cereal aphids and cereal leaf beetle; pulses and forage for pea aphid). Crop area per 5′ cell (≈ 9 × 6 km) was estimated by allocating each province’s Statistics Canada seeded area (mean 2023–2025) in proportion to AAFC’s Spatial Density of Major Crops (2009–2025 Annual Crop Inventory, 230 m). A cell hosts the crop if the crop covers at least 1% of it (≈ 50 ha).</li>
<li><b>Degree-days.</b> Where published development data exist, a cell must accumulate enough heat in an average year to complete the key life stage: crucifer flea beetle 456 DD above 11 °C; English grain aphid 136.8 DD above 4 °C (upper cut-off 24.6 °C); pea aphid 150.4 DD above 2.4 °C (cut-off 28 °C); cereal leaf beetle 553 DD above 7 °C; orange wheat blossom midge 874 DD above 5 °C (90% adult emergence); bertha armyworm 790 DD above 7 °C. Degree-days were computed from WorldClim monthly minimum and maximum temperatures with the single-sine method, for current climate and the mean of six CMIP6 models for 2041–2060 (SSP2-4.5). Other species are not yet parameterized.</li>
<li><b>Biotic requirement for beneficials.</b> Predators are mapped only where cropland and aphid prey habitat (English grain, bird cherry-oat, pea or cereal grass aphid at risk) occur.</li>
<li><b>Migrants.</b> Diamondback moth and aster leafhopper arrive on winds each year; the tool reports seasonal exposure of host crops rather than spread from a point.</li>
</ol>
<h2>Spread and crop impact</h2>
<p>The simulator starts the pest at a point you choose and lets it spread at a constant rate (km per year) through 10′ cells (≈ 15 km) where it can establish, with jumps of up to ≈ 40 km across unsuitable gaps. Each cell’s arrival year is its travel distance divided by the rate. The host-crop area reached is summed by year. Only cabbage seedpod weevil has a published spread rate (≈ 55 km/yr in Alberta); for the other pests the default rate is a placeholder to be set during the 2027 evaluation. Spread into the United States is not modelled.</p>
<h2>Limitations</h2>
<ul>
<li>All maps are preliminary; parameters will be reviewed with entomologists species by species in 2027.</li>
<li>Within the Prairie farm zone, host crops are widespread, so v2 changes Prairie maps much less than it changes non-farm areas.</li>
<li>Degree-days from monthly averages miss year-to-year and day-to-day variation; cold-winter survival, moisture (e.g. May–June rain for wheat midge emergence), natural enemies and management are not yet included.</li>
<li>The 1% host threshold and placeholder spread rates are adjustable assumptions.</li>
<li>Host-crop data cover Canada only.</li>
</ul>
<h2>Sources</h2>
<div id="refList"></div>`
},
fr: {
  skip: "Passer au contenu",
  ribbon: "Prototype v2 aux fins de discussion. Résultats préliminaires en attente de l’évaluation espèce par espèce en 2027; ne constitue pas un produit officiel du gouvernement du Canada.",
  tagline: "Système de renseignement sur les risques liés aux insectes · Risque d’établissement, propagation et cultures touchées (prototype v2)",
  tabMap: "Carte", tabSpread: "Propagation et cultures touchées", tabCompare: "Tout comparer", tabEval: "Année d’évaluation 2027", tabAbout: "À propos de la v2",
  chooseInsect: "Choisir un insecte", chooseLayer: "Couche cartographique", choosePeriod: "Période",
  layRisk: "Risque d’établissement", layClim: "Climat seulement (v1)", layHost: "Culture hôte",
  perCur: "Actuel", perFut: "Années 2050",
  opacity: "Opacité", showExcl: "Montrer pourquoi des terres au climat favorable sont exclues", showNovel: "Afficher les zones de climat nouveau (extrapolation du modèle)",
  clickHint: "Cliquez sur la carte pour obtenir les valeurs à cet endroit.",
  pests: "Ravageurs", bens: "Insectes utiles", pest: "Ravageur", ben: "Utile", migrant: "Migrateur",
  conf: {High: "Confiance élevée (modèle climatique)", Moderate: "Confiance modérée (modèle climatique)", Low: "Confiance faible (modèle climatique)"},
  confShort: {High: "Élevée", Moderate: "Modérée", Low: "Faible"},
  kRisk: "de la zone agricole des Prairies à risque d’établissement actuellement", kRiskF: "de la zone agricole des Prairies à risque d’établissement dans les années 2050", kClim: "climat seulement (v1) : {p} %",
  kHost: "de culture hôte dans la zone à risque actuellement", kHostF: "de culture hôte dans la zone à risque dans les années 2050",
  hWhat: "Ce que la v2 ajoute au modèle climatique", hBio: "Données biologiques utilisées", hValid: "Performance du modèle climatique (v1)",
  removed: "Terres au climat favorable au Canada (zone de la carte) retirées : {nohost} km² sans culture hôte, {cool} km² avec trop peu de degrés-jours{prey}.",
  removedPrey: ", {p} km² sans habitat de pucerons proies",
  climVsRisk: "Climat favorable : {a} km² → risque d’établissement : {b} km² (partie canadienne de la carte).",
  hostRow: "Cultures hôtes", ddRow: "Besoins en degrés-jours", ddNone: "Pas encore paramétré (évaluation 2027)", spreadRow: "Vitesse de propagation",
  spreadPub: "{r} km/an (publiée)", spreadPh: "Aucune vitesse publiée; la valeur par défaut de {r} km/an est provisoire",
  spreadNA: "Sans objet", preyRow: "Exigence biotique", preyTxt: "Habitat de pucerons proies (puceron des épis, du merisier à grappes, du pois ou des graminées à risque dans la cellule)",
  ddFmt: "{req} degrés-jours au-dessus de {base} °C{upper} ({what})", ddUpper: " (seuil supérieur {u} °C)",
  migrantNote: "Migrateur : les populations arrivent chaque année portées par les vents du sud. La carte montre où les insectes qui arrivent trouvent des cultures hôtes et des conditions favorables, et non où ils hivernent.",
  aucRow: "ASC (validation croisée spatiale)", cbiRow: "Indice de Boyce", recRow: "Enregistrements (Amérique du Nord)",
  legRisk: "Risque d’établissement", riskCls: ["", "Faible", "Modéré", "Élevé"],
  exclCls: ["Climat favorable, aucune culture hôte", "Culture hôte présente, trop peu de degrés-jours", "Aucun habitat de pucerons proies"],
  legClim: "Favorabilité climatique (v1)", climCls: ["Défavorable", "Faible", "Modérée", "Élevée"], legNovel: "Climat nouveau (extrapolation)",
  legHost: "Superficie de la culture hôte (% de la cellule)", hostCls: ["1–5 %", "5–15 %", "15–30 %", "≥ 30 %"],
  legSub: {cur: "Climat actuel (1970–2000)", fut: "2041–2060, SSP2-4.5, moyenne de 6 modèles climatiques"},
  legCanada: "Les données sur les cultures hôtes couvrent le Canada seulement; les zones des États-Unis sont vides dans les couches de risque et de cultures.",
  popTitle: "À cet endroit (cellule de 10′, ≈ 15 km)", popClim: "Favorabilité climatique (v1)", popRisk: "Risque d’établissement (v2)",
  popHost: "Culture hôte dans la cellule", popDD: "Degrés-jours au-dessus de {b} °C", popNeeds: "besoin : {r}", popNone: "Aucune donnée ici (hors des terres).",
  popOutside: "Hors du Canada : aucune donnée sur les cultures hôtes.", popNoRisk: "Climat défavorable",
  spTitle: "Simulateur de propagation et de cultures touchées",
  spIntro: "Simule l’établissement d’un ravageur en un point et sa propagation à vitesse constante dans les terres où il peut s’établir. Indique la superficie de cultures hôtes atteinte chaque année.",
  spPlace: "Placer le point d’introduction", spPlacing: "Cliquez sur la carte pour placer le point d’introduction…", spClear: "Effacer",
  spBasis: "Où peut-il s’établir?", spBasisRisk: "Risque d’établissement (modèle climatique + culture hôte + degrés-jours)", spBasisHost: "Culture hôte + degrés-jours seulement (sans le modèle climatique)",
  spBasisAuto: "Le modèle climatique couvre moins de 20 % de la superficie des cultures hôtes de cet insecte; la base « culture hôte + degrés-jours » est donc choisie par défaut. Changez-la pour comparer.",
  spRate: "Vitesse de propagation (km par an)", spYears: "Nombre d’années simulées", spPeriod: "La période climatique suit la carte (Actuel ou Années 2050).",
  spRatePub: "Valeur par défaut tirée d’une propagation publiée : {src}", spRatePh: "Valeur provisoire ({r} km/an) : aucune vitesse publiée – à établir lors de l’évaluation 2027.",
  spNoPoint: "Choisissez « Placer le point d’introduction », puis cliquez dans la zone colorée.",
  spNotEst: "Cet endroit ne permet pas l’établissement selon la base choisie (aucune culture hôte, trop froid ou climat défavorable dans un rayon d’environ 40 km). Cliquez dans la zone colorée.",
  spSnapped: "Déplacé vers la cellule la plus proche où l’établissement est possible (à {d} km).",
  spMigrant: "{name} est un migrateur qui arrive chaque année avec les vents; la propagation à partir d’un point ne s’applique donc pas. Chaque saison, les cultures hôtes de la zone à risque peuvent être exposées : {a} ({p} % de la superficie des cultures hôtes de la partie canadienne de la carte).",
  spBen: "La simulation de propagation et de cultures touchées s’applique aux ravageurs. Pour les insectes utiles, utilisez l’onglet Carte pour voir où ils peuvent s’établir dans les terres cultivées où se trouvent des pucerons proies.",
  spAfter: "Après {y} ans", spReached: "Superficie atteinte", spCrop: "Culture hôte atteinte", spShare: "de la superficie des cultures hôtes de la carte",
  spChartTitle: "Superficie de cultures hôtes atteinte par année", spChartY: "Milliers d’hectares", spChartX: "Années après l’introduction",
  spTable: "Afficher sous forme de tableau", spThYear: "Année", spThArea: "Superficie atteinte (km²)", spThCrop: "Culture hôte atteinte (milliers d’ha)", spThPct: "% des cultures hôtes de la carte",
  spLegend: "Année d’arrivée", spAssump: "Hypothèses : vitesse de propagation constante; déplacement seulement dans les cellules où l’établissement est possible, avec des sauts au-dessus d’espaces d’au plus ≈ 40 km; cultures hôtes fixées aux superficies de 2023–2025; aucune mesure de lutte; Canada seulement (propagation aux États-Unis non modélisée). Ce sont des scénarios de planification, et non des prévisions.",
  ha: "ha", acres: "acres", thHa: "milliers d’ha", mHa: "millions d’ha", mAc: "millions d’acres",
  cmpTitle: "Climat seul et risque d’établissement dans la zone agricole des Prairies",
  cmpLede: "Part de la zone agricole des Prairies (cellules de l’Alberta, de la Saskatchewan et du Manitoba comptant au moins 10 % de terres cultivées) jugée favorable par le modèle climatique seul (v1) et à risque d’établissement lorsque la présence des cultures hôtes, des degrés-jours et, pour les insectes utiles, des pucerons proies est exigée (v2). Climat actuel. Cliquez sur une ligne pour afficher l’insecte sur la carte.",
  cmpClim: "Climat seulement (v1)", cmpRisk: "Risque d’établissement (v2)", cmpAxis: "% de la zone agricole des Prairies",
  cmpNote: "La plus grande partie de la zone agricole des Prairies cultive les cultures hôtes; l’écart y est donc faible. La v2 retire surtout des terres non agricoles comme la côte de la Colombie-Britannique et la forêt boréale (voir la carte).",
  showTable: "Afficher sous forme de tableau",
  thInsect: "Insecte", thGroup: "Groupe", thClim: "Climat seulement (%)", thRisk: "Risque d’établissement (%)", thRiskF: "Risque 2050 (%)", thHost: "Culture hôte à risque (milliers d’ha)", thConf: "Confiance du modèle climatique",
  evTitle: "Année d’évaluation espèce par espèce (2027)",
  evLede: "Les cartes de ce prototype sont préliminaires. En 2027, chaque modèle sera évalué et ajusté une espèce à la fois avec les entomologistes du projet, puis validé à l’aide des données de relevés et de piégeage des Prairies. Suivez les progrès ci-dessous : les statuts sont d’abord établis d’après les données actuelles et peuvent être modifiés; les modifications sont enregistrées dans ce navigateur seulement – exportez-les pour les partager.",
  evSchedule: "Calendrier proposé", evMonth: "Mois", evSpecies: "Espèces", evFocus: "Objet",
  evChecklist: "Liste de vérification de l’évaluation", evNotes: "Notes", evExportCsv: "Exporter CSV", evExportJson: "Exporter JSON", evImport: "Importer JSON", evReset: "Rétablir les statuts automatiques",
  evResetQ: "Supprimer toutes les modifications enregistrées dans ce navigateur et rétablir les statuts automatiques?", evSaved: "Enregistré dans ce navigateur.", evImported: "Importé.", evBadFile: "Ce fichier n’a pas pu être lu comme une exportation d’évaluation IRIS.",
  evParams: "Paramètres biologiques et sources", evThHost: "Cultures hôtes", evThDD: "Degrés-jours", evThSrc: "Source", evThSpread: "Vitesse de propagation", evThMig: "Migrateur",
  evAutoTip: "Statut automatique : {why}", evProgress: "{done} étapes terminées sur {total} · {attn} à surveiller",
  st: {todo: "Non commencé", prog: "En cours", done: "Terminé", attn: "À surveiller", na: "Sans objet"},
  steps: {data: "Vérification des occurrences", preds: "Prédicteurs et calibrage", bio: "Paramètres biologiques", host: "Couches hôtes et biotiques", expert: "Examen par des experts", valid: "Validation indépendante", spread: "Paramètres de propagation", final: "Cartes finales"},
  stepsX: {data: "Ajouter les données de relevés, de pièges et de Survey123 des Prairies; retirer les enregistrements mal identifiés ou imprécis.", preds: "Revoir les variables (p. ex. température hivernale sous la neige), la correction des biais et l’aire de calibrage.", bio: "Degrés-jours, limites de froid et de chaleur, diapause et besoins en humidité, d’après la littérature et les experts.", host: "Vérifier les cultures hôtes, les hôtes de remplacement, les proies et le seuil de présence (1 % de la cellule).", expert: "Examiner les cartes avec les entomologistes du projet.", valid: "Tester avec des données indépendantes des Prairies non utilisées pour l’ajustement.", spread: "Établir la vitesse de dispersion et les obstacles; confirmer avec la propagation historique connue.", final: "Publier les cartes validées et mettre à jour l’outil."},
  why: {lowConf: "modèle climatique de faible confiance", prFail: "la plupart des enregistrements connus des Prairies prédits défavorables", fewNA: "moins de 30 enregistrements nord-américains", novel: "≥ 5 % de la zone agricole a un climat nouveau en 2050", ddDone: "seuil de degrés-jours tiré de la littérature", ddTodo: "aucun paramètre de degrés-jours pour l’instant", hostDraft: "couche provisoire de cultures hôtes ajoutée dans la v2", midge: "sites de pièges de Midgebusters utilisés pour une vérification globale", pubRate: "vitesse de propagation publiée disponible", noRate: "aucune vitesse de propagation publiée", migr: "migrateur – propagation à partir d’un point sans objet", benef: "insecte utile – propagation non modélisée", none: "aucune donnée pour l’instant"},
  months: ["Janvier", "Février", "Mars", "Avril", "Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"],
  sched: [
    ["OWBM,CLB", "Ravageurs de la proposition disposant de données de surveillance des Prairies (Midgebusters, relevés des céréales)"],
    ["CFB,SFB", "Altises du canola – données de relevés des Prairies, hivernage"],
    ["EGA,BCOA", "Pucerons des céréales – degrés-jours, migration, phénologie de l’hôte"],
    ["PEA,LYG", "Ravageurs des légumineuses et du canola – définition des cultures hôtes"],
    ["ALH", "Cicadelle de l’aster – arrivée des migrateurs et jaunisse de l’aster"],
    ["BAW,CSW", "Légionnaire bertha et charançon de la silique – données de pièges à phéromones, vitesses de propagation"],
    ["DBM,CGA", "Fausse-teigne des crucifères (migratrice) et puceron des graminées (peu d’enregistrements)"],
    ["C7,ADB,HAX", "Coccinelles (introduites et indigènes)"],
    ["HCO,H13", "Coccinelles indigènes"],
    ["SYR,CHR", "Syrphes et chrysopes – taxons de niveau groupe"],
    ["NAB,ORI", "Nabides et punaises pirates – taxons de niveau groupe"],
    ["", "Simulations de propagation et scénarios de cultures touchées pour tous les ravageurs; outil et rapport finaux"]],
  general: "Le risque d’établissement signifie que le modèle climatique juge la cellule favorable ET que la culture hôte y est cultivée ET (lorsque connu) qu’il y a assez de degrés-jours pour compléter une génération. Ce n’est pas une prévision d’infestation ou de dommages. À utiliser avec le dépistage local et les seuils économiques.",
  footer: "Prototype IRIS v2 · Agriculture et Agroalimentaire Canada et Université de la Colombie-Britannique · Financé par le Fonds de développement agricole de la Saskatchewan et des cofinanceurs. Fond de carte : Esri, HERE, Garmin, © contributeurs d’OpenStreetMap. Climat : WorldClim 2.1 (CMIP6). Cultures : Densité spatiale des principales cultures d’AAC; Statistique Canada, tableau 32-10-0359-01. Occurrences : GBIF et relevés de partenaires.",
  caveat: {
    CGA: "Confiance faible : seulement 78 enregistrements, tous du nord-ouest Pacifique des États-Unis. Le modèle climatique ne couvre presque aucune superficie de céréales des Prairies; utilisez la base « culture hôte + degrés-jours » dans le simulateur.",
    OWBM: "Seulement 7 des enregistrements utilisés proviennent d’Amérique du Nord. Les données de Midgebusters des Prairies seront ajoutées lors de l’évaluation 2027.",
    CSW: "Le modèle climatique (surtout des enregistrements européens) ne juge presque aucune partie des Prairies favorable, bien que le charançon soit établi dans le sud de l’Alberta et de la Saskatchewan. Le simulateur utilise donc par défaut la base « culture hôte + degrés-jours », avec la vitesse publiée d’environ 55 km/an.",
    CLB: "Le modèle climatique ne couvre qu’environ 7 % de la superficie de céréales des Prairies, bien que le criocère soit présent dans les trois provinces des Prairies; comparez les deux bases dans le simulateur.",
    SYR: "Confiance faible pour les Prairies : aucun enregistrement dans la zone agricole des Prairies; la favorabilité y est probablement sous-estimée. Groupe de niveau famille.",
    CHR: "Groupe de niveau famille (chrysopes vertes); le modèle échoue à la vérification des enregistrements des Prairies.",
    NAB: "Groupe de niveau genre (Nabis spp.).", ORI: "Groupe de niveau genre (Orius spp.).",
    DBM: "La fausse-teigne des crucifères arrive chaque printemps avec les vents du sud; le modèle climatique reflète des populations résidentes, rares dans les Prairies.",
    ALH: "Les populations de cicadelles de l’aster dans les Prairies sont en grande partie migratrices.",
    HAX: "Espèce introduite.", C7: "Espèce introduite."
  },
  about: `<h1>À propos d’IRIS v2</h1>
<p class="lede">La version 2 ajoute des connaissances sur les cultures et la biologie aux modèles climatiques d’IRIS afin que les cartes montrent où chaque insecte pourrait s’établir sur les terres agricoles, comment il pourrait se propager à partir d’un seul point d’introduction et quelle superficie cultivée il pourrait atteindre. Tous les résultats sont préliminaires et seront évalués espèce par espèce en 2027.</p>
<h2>Pourquoi une v2</h2>
<p>Les cartes de la v1 reposaient sur le climat seulement. Le climat peut convenir à un insecte là où sa culture hôte n’est pas cultivée – par exemple, le modèle climatique jugeait la région de Vancouver favorable à la cécidomyie du blé, même si on n’y cultive presque pas de blé. La v2 exige aussi la présence de la culture hôte (et d’autres conditions biologiques).</p>
<h2>Construction du risque d’établissement</h2>
<ol>
<li><b>Favorabilité climatique</b> tirée des modèles d’ensemble de la v1 (MaxEnt, forêt aléatoire, GAM; WorldClim 2.1, 5′), classée au seuil du 10e centile.</li>
<li><b>Cultures hôtes.</b> Chaque ravageur est associé à ses cultures hôtes (p. ex. le blé pour la cécidomyie; le canola et la moutarde pour les altises, la légionnaire bertha, la fausse-teigne des crucifères et le charançon de la silique; les céréales pour les pucerons des céréales et le criocère; les légumineuses et les fourrages pour le puceron du pois). La superficie de chaque culture par cellule de 5′ (≈ 9 × 6 km) a été estimée en répartissant la superficie ensemencée de chaque province selon Statistique Canada (moyenne 2023–2025) en proportion de la Densité spatiale des principales cultures d’AAC (Inventaire annuel des cultures 2009–2025, 230 m). Une cellule héberge la culture si celle-ci couvre au moins 1 % de la cellule (≈ 50 ha).</li>
<li><b>Degrés-jours.</b> Lorsque des données de développement publiées existent, une cellule doit accumuler assez de chaleur au cours d’une année moyenne pour compléter le stade clé : altise des crucifères 456 DJ au-dessus de 11 °C; puceron des épis 136,8 DJ au-dessus de 4 °C (seuil supérieur 24,6 °C); puceron du pois 150,4 DJ au-dessus de 2,4 °C (seuil 28 °C); criocère des céréales 553 DJ au-dessus de 7 °C; cécidomyie du blé 874 DJ au-dessus de 5 °C (émergence de 90 % des adultes); légionnaire bertha 790 DJ au-dessus de 7 °C. Les degrés-jours ont été calculés à partir des températures mensuelles minimales et maximales de WorldClim par la méthode du sinus simple, pour le climat actuel et la moyenne de six modèles CMIP6 pour 2041–2060 (SSP2-4.5). Les autres espèces ne sont pas encore paramétrées.</li>
<li><b>Exigence biotique des insectes utiles.</b> Les prédateurs sont cartographiés seulement là où se trouvent des terres cultivées et un habitat de pucerons proies (puceron des épis, du merisier à grappes, du pois ou des graminées à risque).</li>
<li><b>Migrateurs.</b> La fausse-teigne des crucifères et la cicadelle de l’aster arrivent chaque année avec les vents; l’outil indique l’exposition saisonnière des cultures hôtes plutôt qu’une propagation à partir d’un point.</li>
</ol>
<h2>Propagation et cultures touchées</h2>
<p>Le simulateur place le ravageur au point choisi et le laisse se propager à vitesse constante (km par an) dans les cellules de 10′ (≈ 15 km) où il peut s’établir, avec des sauts d’au plus ≈ 40 km au-dessus d’espaces défavorables. L’année d’arrivée de chaque cellule correspond à la distance parcourue divisée par la vitesse. La superficie de cultures hôtes atteinte est additionnée par année. Seul le charançon de la silique a une vitesse de propagation publiée (≈ 55 km/an en Alberta); pour les autres ravageurs, la valeur par défaut est provisoire et sera établie lors de l’évaluation 2027. La propagation aux États-Unis n’est pas modélisée.</p>
<h2>Limites</h2>
<ul>
<li>Toutes les cartes sont préliminaires; les paramètres seront revus avec les entomologistes espèce par espèce en 2027.</li>
<li>Dans la zone agricole des Prairies, les cultures hôtes sont répandues; la v2 modifie donc beaucoup moins les cartes des Prairies que celles des zones non agricoles.</li>
<li>Les degrés-jours calculés à partir de moyennes mensuelles ne tiennent pas compte de la variation d’une année ou d’un jour à l’autre; la survie hivernale, l’humidité (p. ex. la pluie de mai et juin pour l’émergence de la cécidomyie), les ennemis naturels et les pratiques de gestion ne sont pas encore inclus.</li>
<li>Le seuil de 1 % pour la présence de l’hôte et les vitesses de propagation provisoires sont des hypothèses modifiables.</li>
<li>Les données sur les cultures hôtes couvrent le Canada seulement.</li>
</ul>
<h2>Sources</h2>
<div id="refList"></div>`
}};
