/* IRIS v5 – interface text, English and French.
   French is a working draft and must be reviewed by AAFC Translation Services before public release. */
window.IRIS_I18N = {
en: {
  skip: "Skip to content",
  ribbon: "Prototype v5 for discussion. Preliminary results awaiting species-by-species evaluation in 2027; not an official Government of Canada product.",
  tagline: "Insect Risk Intelligence System · Establishment risk, spread, crop impact and surveys (v5 prototype)",
  tabMap: "Map", tabSpread: "Spread & crop impact", tabCompare: "Compare all", tabEval: "Evaluation year 2027", tabAbout: "About v5", tabSurveys: "Surveys",
  chooseInsect: "Choose an insect", chooseLayer: "Map layer", choosePeriod: "Period",
  layRisk: "Establishment risk", layClim: "Climate only", layHost: "Host crop",
  perCur: "Current", perFut: "2050s",
  opacity: "Opacity", showExcl: "Show why climate-suitable land is excluded", showNovel: "Show novel-climate areas (model extrapolation)",
  clickHint: "Click the map for values at that location.",
  pests: "Pests", bens: "Beneficial insects", pest: "Pest", ben: "Beneficial", migrant: "Migrant",
  conf: {High: "High confidence (climate model)", Moderate: "Moderate confidence (climate model)", Low: "Low confidence (climate model)"},
  confShort: {High: "High", Moderate: "Moderate", Low: "Low"},
  kRisk: "of the Prairie farm zone at establishment risk now", kRiskF: "of the Prairie farm zone at establishment risk in the 2050s", kClim: "climate only: {p}%",
  kHost: "of host crop in the risk area now", kHostF: "of host crop in the risk area in the 2050s",
  hWhat: "What host crops and degree-days add", hBio: "Biology used", hValid: "Climate model",
  removed: "Climate-suitable land in Canada (map area) removed: {nohost} km² without the host crop, {cool} km² with too few degree-days{prey}.",
  removedPrey: ", {p} km² without aphid prey habitat",
  climVsRisk: "Climate-suitable: {a} km² → establishment risk: {b} km² (Canadian part of the map).",
  hostRow: "Host crops", ddRow: "Degree-day requirement", ddNone: "Not yet parameterized (2027 evaluation)", spreadRow: "Spread rate",
  spreadPub: "{r} km/yr (published)", spreadPh: "No published rate; tool default {r} km/yr is a placeholder",
  spreadNA: "Not applicable", preyRow: "Biotic requirement", preyTxt: "Aphid prey habitat (English grain, bird cherry-oat, pea or cereal grass aphid at risk in the cell)",
  ddFmt: "{req} degree-days above {base} °C{upper} ({what})", ddUpper: " (upper cut-off {u} °C)",
  migrantNote: "Migrant: populations arrive each year on winds from the south. The map shows where arriving insects find host crops and suitable conditions, not where they overwinter.",
  aucRow: "AUC (spatial cross-validation)", cbiRow: "Boyce index", recRow: "Occurrence records (North America)",
  verRow: "Model version", verV3: "v3 refit (December 2026), used since v4: new GBIF records, a {km} km calibration area and five algorithms: {w}", verV1: "v1 model (not refitted)", verV1kept: "v1 model (a v3 refit was tested and not used)",
  selRow: "Model choice", selV1: "v1 model: {c}% of {n} {ev} predicted suitable, with {z}% of the Prairie farm zone suitable; skill {k}.", selV3: "v3 refit: {c}% of {n} {ev} predicted suitable, with {z}% of {area} suitable; skill {k}.",
  evName: {rec: "new GBIF records in the Prairie farm zone", mid: "Midgebusters 2026 trap sites that caught midge", prov: "held-out Prairie records (province test)", trans: "held-out Prairie records (transfer test)"},
  areaName: {rec: "the Prairie farm zone", mid: "the Prairie farm zone", prov: "random cells in the held-out provinces", trans: "random Prairie cells"},
  selEnd: {v3: "The v3 refit has the higher skill and is used.", v1: "The v1 model has the higher skill and is kept.", tie: "Equal skill: the v1 model is kept."},
  selDef: "Skill = share of independent records predicted suitable minus share of the area rated suitable; 0 means no better than chance.",
  hoRow: "Prairie transfer test", hoTxt: "Refitted without any Alberta, Saskatchewan or Manitoba records: AUC {auc}; {cap}% of the {n} held-out Prairie records predicted suitable", hoNone: "Not possible: fewer than 5 records in the Prairie provinces",
  ptRow: "Prairie province test", ptTxt: "Refitted without one Prairie province at a time, keeping the other two: {cap}% of {n} held-out records in {np} province(s) predicted suitable ({bg}% of sampled cells in the held-out province were also predicted suitable)", ptNone: "Not possible: no Prairie province with 5 or more records",
  algName: {mx: "MaxEnt", rf: "random forest", gam: "GAM", brt: "boosted regression trees", ann: "neural network"},
  legRisk: "Establishment risk", riskCls: ["", "Low", "Moderate", "High"],
  exclCls: ["Suitable climate, no host crop", "Host crop present, too few degree-days", "No aphid-prey habitat"],
  legClim: "Climatic suitability", climCls: ["Unsuitable", "Low", "Moderate", "High"], legNovel: "Novel climate (extrapolation)",
  legHost: "Host crop area (% of cell)", hostCls: ["1–5%", "5–15%", "15–30%", "≥ 30%"],
  legSub: {cur: "Current climate (1970–2000)", fut: "2041–2060, SSP2-4.5, mean of 6 climate models"},
  legCanada: "Host-crop data cover Canada only; U.S. areas are blank in the risk and host layers.",
  popTitle: "At this location (10′ cell, ≈ 18 × 11 km)", popClim: "Climate suitability", popRisk: "Establishment risk",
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
  cmpLede: "Share of the Prairie agricultural zone (Alberta, Saskatchewan and Manitoba cells with ≥ 10% cropland) rated suitable by the climate model alone and at establishment risk once host crops, degree-days and, for beneficials, aphid prey are required. Current climate. Click a row to open that insect on the map.",
  cmpClim: "Climate only", cmpRisk: "Establishment risk", cmpAxis: "% of Prairie agricultural zone",
  cmpNote: "Most of the Prairie farm zone grows the host crops, so the difference there is small; the host-crop requirement mainly removes non-farm land such as coastal British Columbia and the boreal forest (see the map).",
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
  why: {lowConf: "low-confidence climate model", prFail: "most known Prairie records predicted unsuitable", fewNA: "fewer than 30 North American records", novel: "≥ 5% of the farm zone has novel 2050s climate", ddDone: "degree-day threshold taken from the literature", ddTodo: "no degree-day parameters yet", hostDraft: "draft host-crop layer added in v2", midge: "Midgebusters trap sites used for an aggregate check", pubRate: "published spread rate available", noRate: "no published spread rate", migr: "migrant – point spread not applicable", benef: "beneficial – spread not modelled", none: "no evidence yet", v3preds: "refitted in v3 (new GBIF records, 200 km calibration area, five algorithms)", v3ho: "passes the independent Prairie tests (≥ 50% of held-out Prairie records captured)", v3hoFail: "fails the Prairie transfer test: without Prairie records, fewer than half of them are predicted suitable, so the Prairie map rests on the Prairie records used to fit it", v3ptFail: "fails the Prairie province test: fewer than half of the records in a held-out Prairie province predicted suitable", v4kept: "refitted in v3; the v1 model did as well or better on independent Prairie records and is kept", selOk: "the v1 model and the v3 refit compared on independent Prairie records; the model used predicts them better than chance", selNone: "neither the v1 model nor the v3 refit predicts independent Prairie records better than chance"},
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
  contacts: 'Principal investigator: Dr. Tyler Wist, Agriculture and Agri-Food Canada, Saskatoon · <a href="mailto:Tyler.Wist@agr.gc.ca">Tyler.Wist@agr.gc.ca</a> · <a href="tel:+13062512592">306-251-2592</a> &nbsp;|&nbsp; Lead developer: Dr. Vivek Srivastava · <a href="mailto:viveksrivastava09@gmail.com">viveksrivastava09@gmail.com</a>',
  footer: "IRIS prototype v5 · Agriculture and Agri-Food Canada and University of British Columbia · Funded by the Saskatchewan Agriculture Development Fund and co-funders. Basemap: Esri, HERE, Garmin, © OpenStreetMap contributors. Climate: WorldClim 2.1 (CMIP6). Crops: AAFC Spatial Density of Major Crops; Statistics Canada Table 32-10-0359-01. Boundaries: Statistics Canada 2021 census subdivisions. Occurrences: GBIF and partner surveys.",
  caveat: {
    CGA: "Low confidence: only 78 records, all from the U.S. Pacific Northwest. The climate model covers almost none of the Prairie cereal area; use the host + degree-day basis in the spread tool.",
    OWBM: "Only 7 of the records used are from North America. Of the 93 Midgebusters trap sites that caught midge in 2026, the map rates 89 (96%) suitable, with 87% of the Prairie farm zone suitable; the 4 misses are in southern and south-central Alberta. A v3 refit rated the whole farm zone suitable and could not be tested, so this v1 model is kept.",
    CSW: "The climate model (mostly European records) rates almost none of the Prairies suitable, although the weevil is established in southern Alberta and Saskatchewan. The spread tool therefore uses host + degree-days by default, with the published ≈ 55 km/yr spread rate. A v3 refit with 1990–2026 records did no better (none of 7 held-out Prairie records predicted suitable), so this v1 model is kept.",
    CLB: "The climate model covers only about 7% of the Prairie cereal area although the beetle occurs in all three Prairie provinces; compare both bases in the spread tool. A v3 refit did worse (none of 22 held-out Prairie records predicted suitable), while this v1 model rated 5 of 6 Prairie records it had never used suitable, so it is kept.",
    SYR: "Family-level group. v3 added 1,451 Prairie records (v1 had none) and rates 30% of the Prairie farm zone suitable (Manitoba 94%, Alberta 23%, Saskatchewan 17%). Low confidence: cross-validated AUC 0.66, and the Prairie province test captures 59% of held-out records against 46% of random Prairie cells.",
    CHR: "Family-level group of green lacewings; the model fails the Prairie record check. A v3 refit rated more of the zone suitable but predicted none of 149 held-out Prairie records suitable; this v1 model rates 13% of new Prairie records suitable with 4% of the zone suitable, so it is kept.",
    NAB: "Genus-level group (Nabis spp.).", ORI: "Genus-level group (Orius spp.).",
    DBM: "Diamondback moth arrives on southerly winds each spring; the climate model reflects resident populations, which are rare on the Prairies.",
    ALH: "Aster leafhopper populations on the Prairies are largely migrant. This v1 model and a v3 refit both rate the whole Prairie farm zone suitable, so neither separates places within the Prairies; the v1 model is kept.",
    HAX: "Introduced species. v3 rates 6% of the Prairie farm zone suitable, mostly in Manitoba (35%). Refitted without Manitoba, it captures 4 of 26 Manitoba records, so Prairie confidence is low.", C7: "Introduced species.",
    LYG: "Since v3 the map covers the genus Lygus (all species). It rates 93% of the Prairie farm zone suitable. Held-out Prairie records are captured (93%), but so are most random Prairie cells (92%), so the map does not separate higher- from lower-risk places within the Prairies."
  },
  // my farm
  tabFarm: "My farm",
  fmTitle: "My farm: insect risk where you farm",
  fmIntro: "Find your municipality or town, use your location, or click the map. The tool lists the pests of your crops with their establishment risk now and in the 2050s, whether each is documented in your province, and wheat midge scouting dates.",
  fmFind: "Find a municipality, town or coordinates", fmFindPh: "e.g. Sherwood No. 159, or 50.45, -104.61",
  fmGeo: "Use my location", fmGeoBusy: "Finding your location…", fmGeoErr: "Your location could not be found. Search or click the map instead.",
  fmBadFind: "Not found. Pick a name from the list or type latitude, longitude (e.g. 50.45, -104.61).",
  fmPrivacy: "Your location stays in this browser: it is not sent anywhere, saved or added to the page address.",
  fmReport: "Report a pest",
  fmReportNote: "Seen a pest in your field? Send a report through the IRIS field survey (Surveys tab). The location you chose here is not passed to the form; you set the report location in the form itself.",
  fmGrow: "I grow (leave all unticked to see every pest)",
  crops: {wheat: "Wheat", ocer: "Barley, oats or other cereals", canola: "Canola", mustard: "Mustard", pulses: "Pulses (peas, lentils, beans)", forage: "Forage legumes and hay"},
  fmClickHint: "Click the map to choose a location.", fmNoLoc: "Choose a location to see the insects there.",
  fmPoint: "Point {lat}° N, {lon}° W", fmMine: "Your location",
  fmCell: "Values for the 10′ map cell (≈ 18 × 11 km) containing this point.",
  fmMuniLine: "{type}, {prov} · {a} km² · {fz}% in the Prairie farm zone",
  fmMuniNote: "Shares are of the municipality’s area, from the 5′ maps (cells of about 9 × 6 km).",
  fmTownNote: "Values are for the 10′ map cell (≈ 18 × 11 km) containing this place.",
  fmOutside: "This location is outside Alberta, Saskatchewan and Manitoba. Provincial status covers the Prairie provinces only.",
  fmPests: "Pests of your crops", fmPestsAll: "Pests (all crops)", fmBens: "Natural enemies (beneficial insects)", fmNone: "None of the 13 mapped pests feeds on the crops ticked.",
  fmNow: "Now", fmFut: "2050s", fmHost: "{host}: {p}% of {where}", fmWhereCell: "the cell", fmWhereMuni: "the area",
  fmShow: "Show on map", fmMore: "Details, sources and links", fmPrint: "Print or save as PDF", fmClear: "Clear",
  fmAtRisk: "At risk in {p}% of the area", fmHM: "moderate or high in {q}%",
  fmPossible: "Possible: documented {inprov}",
  fmPossibleX: "The map shows no risk here, but this insect is documented {inprov}; the model under-predicts its range. Treat it as possible wherever its host crop is grown.",
  rsn: ["Not climatically suitable", "", "", "", "No host crop", "Too few degree-days", "No aphid prey habitat"], fmNoData: "No data",
  known: {P: "Documented {inprov}", S: "Arrives most years ({prov})", R: "Recorded {inprov}, not established", N: "Not reported in Canada", X: "Status {inprov} not yet compiled"},
  provName: {AB: "Alberta", SK: "Saskatchewan", MB: "Manitoba"}, provIn: {AB: "in Alberta", SK: "in Saskatchewan", MB: "in Manitoba"},
  pc: {High: "Prairie confidence: high", Moderate: "Prairie confidence: moderate", Low: "Prairie confidence: low"},
  pcShort: {High: "High", Moderate: "Moderate", Low: "Low"},
  pcWhy: {few: "only {n} occurrence records in the Prairie farm zone", none: "no occurrence records in the Prairie farm zone", prFail: "most known Prairie records fall outside the predicted area", missed: "documented {inprov}, but only {p} of that province’s farm zone is mapped at risk", capped: "fewer than {n} records in the Prairie farm zone, so no higher than moderate", ok: "same as the climate model’s own confidence; no Prairie warning signs"},
  pct: "{p}%",
  pctZoneProv: "Farm zone at risk (map, now)",
  hPrairie: "On the Prairies", hLinks: "Fact sheets, forecasts and thresholds", provLink: "Your provincial insect page: ",
  underNote: "Documented {inprov}, but the map shows little or no risk there. The model under-predicts this insect’s Prairie range: treat it as possible wherever its host crop is grown.",
  srcLabel: "Sources: ", extLang: "",
  rpBtn: "Report a sighting", rpNote: "Opens the IRIS field survey (Survey123) in a new tab.",
  mdTitle: "Wheat midge: when to scout",
  mdDates: "Adult emergence in an average year: 10% ≈ {a} · 50% ≈ {b} · 90% ≈ {c}.",
  mdFut: "2050s climate: 50% ≈ {b} ({d} days earlier).",
  mdScout: "Wheat is at risk from the time heads become visible as the boot splits until mid-flowering. Check fields daily in that window, in the evening when females lay eggs, and on successive nights.",
  mdNote: "Dates use degree-days above 5 °C counted from 1 January (10, 50 and 90% emergence at 693, 784 and 874) with 1970–2000 average temperatures; actual dates vary from year to year. Emergence may be erratic and delayed where May rainfall is below 20 mm. Follow your province’s trap reports for the current season.",
  mdNA: "Wheat midge dates are not available here.",
  prTitle: "IRIS insect risk summary", prMade: "Made on {d} with IRIS v5 (prototype, preliminary results; not an official Government of Canada product).",
  prCrops: "Crops: {c}", prAll: "all mapped crops",
  prTh: {insect: "Insect", now: "Now", fut: "2050s", status: "Status {inprov}", statusX: "Status", conf: "Prairie confidence"},
  prMuniKey: "Now and 2050s: share of the municipality’s area at risk (in brackets: moderate or high risk).",
  prPoss: "Possible †", prPossKey: "† The map shows no risk here, but this insect is documented {inprov}; the model under-predicts its range. Treat it as possible wherever its host crop is grown.",
  knownS: {P: "Documented", S: "Migrant, most years", R: "Recorded, not established", N: "Not reported in Canada", X: "Not yet compiled"},
  prMore: "Fact sheets, thresholds and sources for each insect: “My farm” tab, “Details, sources and links”.",
  prCaveat: "Establishment risk means the climate model rates the area suitable, the host crop is grown there and, where known, there are enough degree-days. It is not a forecast of outbreaks or damage. Use with field scouting and provincial economic thresholds.",
  thPrConf: "Prairie confidence", cmpStar: "low confidence for the Prairies",
  csdType: {RM: "Rural municipality", MU: "Municipality", MD: "Municipal district or county", SA: "Special area", SM: "Specialized municipality", ID: "Improvement district", LGD: "Local government district", NO: "Unorganized", RGM: "Regional municipality", CY: "City", T: "Town", VL: "Village", SV: "Summer village", RV: "Resort village", NV: "Northern village", NH: "Northern hamlet", IRI: "Indian reserve", "S-É": "Indian settlement"},
  about: `<h1>About IRIS v5</h1>
<p class="lede">IRIS v5 combines the climate models with crop and biological knowledge (added in v2) so that maps show where each insect could establish on farmland, how it could spread from a single introduction point, and how much crop area it could reach. All results are preliminary and will be evaluated species by species during 2027. v5 also brings the IRIS field survey and the Midgebusters wheat midge trap survey, with their results, into the same tool.</p>
<h2>What v5 adds</h2>
<p>v5 keeps the v4 climate models, maps and tools unchanged and adds a <b>Surveys</b> tab (the button at the top right):</p>
<ul>
<li><b>IRIS field survey.</b> The same questions as the IRIS Survey123 app: location, crop, one pest per report with a photo, beneficial insects and optional contact details, in English and French. Exact locations are never published.</li>
<li><b>IRIS results.</b> Reports grouped into 50 km hexagons, with counts by pest, crop, beneficial insect and month. The 2026 reports come from the Survey123 app; reports sent through this website appear live once online submissions open.</li>
<li><b>Midgebusters trap survey.</b> The trap-registration and trap-count fields of the Midgebusters spreadsheet (site name, location, operator, set date, variety and refuge; count date, midge count, Zadoks stage, head counts and sample dates), with the trapping instructions.</li>
<li><b>Midgebusters results.</b> The 2026 season (96 traps, 651 checks, 59,174 wheat midge) as season and weekly averages per trap in 50 km hexagons, with the weekly flight curve and the catch by crop stage.</li>
<li><b>Report a pest</b> button in the <b>My farm</b> tab, which opens the IRIS field survey. The location chosen in My farm is not passed to the form.</li>
</ul>
<p>Submissions are stored in a private project spreadsheet that the IRIS team can download as CSV or Excel files. Online submissions are open: the forms send your answers directly to that spreadsheet.</p>
<h2>Project team and contacts</h2>
<ul>
<li>Principal investigator: Dr. Tyler Wist, Agriculture and Agri-Food Canada, Saskatoon · <a href="mailto:Tyler.Wist@agr.gc.ca">Tyler.Wist@agr.gc.ca</a> · <a href="tel:+13062512592">306-251-2592</a></li>
<li>Lead developer: Dr. Vivek Srivastava · <a href="mailto:viveksrivastava09@gmail.com">viveksrivastava09@gmail.com</a></li>
</ul>
<h2>What v4 changes</h2>
<p>v4 set the final climate models, which v5 keeps unchanged. For each insect it uses the climate model with the better independent evidence on the Prairies, and it keeps every feature of v3: the map, My farm, spread and crop impact, the comparison table, the 2027 evaluation tracker and this page.</p>
<p>Eight climate models were refitted in v3 (next section). v4 compares each refit with its v1 model on Prairie records that the model did not use. <b>Prairie skill</b> = share of those records predicted suitable minus share of the area rated suitable, so a map that rates everything suitable scores zero. For v1, the records are GBIF records in the Prairie farm zone that v1 never used (for wheat midge, the 2026 Midgebusters trap sites that caught midge). For the v3 refit, they are the records of the province test. The refit replaces the v1 model only if its skill is higher; a tie keeps v1. The 14 other insects were not refitted and use their v1 models.</p>
<div class="tablev"><table>
<thead><tr><th>Insect</th><th>v1 skill</th><th>v3 refit skill</th><th>Used in v4</th></tr></thead>
<tbody>
<tr data-sel="CSW"><td>Cabbage seedpod weevil</td><td class="n">0.0</td><td class="n">0.0</td><td>v1 (tie)</td></tr>
<tr data-sel="CLB"><td>Cereal leaf beetle</td><td class="n">+75.0</td><td class="n">0.0</td><td>v1</td></tr>
<tr data-sel="OWBM"><td>Orange wheat blossom midge</td><td class="n">+9.0</td><td class="n">0.0</td><td>v1</td></tr>
<tr data-sel="ALH"><td>Aster leafhopper</td><td class="n">0.0</td><td class="n">0.0</td><td>v1 (tie)</td></tr>
<tr data-sel="LYG"><td>Lygus bugs</td><td class="n">−3.1</td><td class="n">+0.4</td><td>v3 refit</td></tr>
<tr data-sel="HAX"><td>Multicoloured Asian lady beetle</td><td class="n">+3.1</td><td class="n">+12.9</td><td>v3 refit</td></tr>
<tr data-sel="SYR"><td>Hoverflies</td><td class="n">0.0</td><td class="n">+13.0</td><td>v3 refit</td></tr>
<tr data-sel="CHR"><td>Green lacewings</td><td class="n">+9.1</td><td class="n">−0.1</td><td>v1</td></tr>
</tbody></table></div>
<p>The evidence is thin. Some insects have few independent records (3 for the cabbage seedpod weevil, 5 for the aster leafhopper, 6 for the cereal leaf beetle), and small differences, such as for Lygus bugs, are within noise. For Lygus bugs the v3 refit also covers the whole genus, the Prairie pest complex, while v1 covered the tarnished plant bug only. The Prairie confidence on each insect card still applies.</p>
<h2>What the v3 refit changed</h2>
<p>The December 2026 validation found eight climate models that were contradicted by provincial records, failed the Prairie record check, or could not be tested on the Prairies: cabbage seedpod weevil, cereal leaf beetle, orange wheat blossom midge, multicoloured Asian lady beetle, green lacewings, hoverflies, aster leafhopper and Lygus bugs. v3 refits these eight. The other 14 climate models are unchanged from v1. Host crops, degree-days, the spread simulator and the My farm tab work as in v2.</p>
<ul>
<li><b>More North American data.</b> Records from 1990–2026 for Canada and the United States were added from GBIF to the v1 records (one record per 5′ cell). This added Prairie records for seven of the eight insects (none for wheat midge), most for hoverflies: 1,451 cells in the Prairie provinces, against none in v1. The Lygus model now covers the genus <i>Lygus</i> (all species), the pest complex in Prairie canola, instead of the tarnished plant bug alone.</li>
<li><b>Snow-insulated winter temperature.</b> v1 used the coldest-month air temperature (WorldClim bio6), which overstates the cold felt by insects that overwinter in soil or litter under snow. v3 estimates the monthly snowpack from WorldClim temperature and precipitation (rain–snow split and degree-day melt) and reduces the winter minimum under the snow, with insulation nearly complete at 50 cm of snow. Degree-days above 5 °C, maximum snowpack and May–August rain are also available to the models. Air-temperature bio6 is no longer used. The aster leafhopper, a migrant, gets a summer-habitat model with no winter variable.</li>
<li><b>Smaller calibration area.</b> Background points are drawn within 200 km of the records (v1: 500 km), weighted by the density of all insect records in GBIF to correct for uneven sampling.</li>
<li><b>Five algorithms.</b> MaxEnt, random forest, GAM, boosted regression trees and an artificial neural network. Each is weighted by its cross-validated AUC; algorithms below 0.7 are dropped (if none reaches 0.7, all those above 0.5 are kept). Each refitted insect’s card lists the weights.</li>
<li><b>Two independent Prairie tests.</b> Transfer test: each refitted model was fitted again with every Alberta, Saskatchewan and Manitoba record removed, then scored on those records. This asks whether the climate niche learnt elsewhere carries over to the Prairies. Province test: the final model was fitted again without one Prairie province at a time, keeping the other two, then scored on the province it had not seen. Both need at least 5 records. The insect card shows both results for the three refits used in v4.</li>
</ul>
<p>Cross-validated AUC values of v3 and v1 are not directly comparable. With a smaller calibration area the background resembles the climate at the records more closely, which lowers AUC without making the map worse.</p>
<h2>Why v2</h2>
<p>The v1 maps used climate alone. Climate can suit an insect where its host crop is not grown – for example, the climate model rated the Vancouver area suitable for orange wheat blossom midge although almost no wheat is grown there. v2 requires the host crop (and other biological conditions) to be present as well.</p>
<h2>How establishment risk is built</h2>
<ol>
<li><b>Climate suitability</b> from the IRIS ensemble climate models (WorldClim 2.1, 5′): v1 models (MaxEnt, random forest, GAM) for 19 insects and v3 refits (five algorithms) for three (hoverflies, multicoloured Asian lady beetle, Lygus bugs), chosen as described above, classed with the 10th-percentile threshold.</li>
<li><b>Host crops.</b> Each pest is linked to its host crops (e.g. wheat for the midge; canola and mustard for flea beetles, bertha armyworm, diamondback moth and cabbage seedpod weevil; cereals for cereal aphids and cereal leaf beetle; pulses and forage for pea aphid). Crop area per 5′ cell (≈ 9 × 6 km) was estimated by allocating each province’s Statistics Canada seeded area (mean 2023–2025) in proportion to AAFC’s Spatial Density of Major Crops (2009–2025 Annual Crop Inventory, 230 m). A cell hosts the crop if the crop covers at least 1% of it (≈ 50 ha).</li>
<li><b>Degree-days.</b> Where published development data exist, a cell must accumulate enough heat in an average year to complete the key life stage: crucifer flea beetle 456 DD above 11 °C; English grain aphid 136.8 DD above 4 °C (upper cut-off 24.6 °C); pea aphid 150.4 DD above 2.4 °C (cut-off 28 °C); cereal leaf beetle 553 DD above 7 °C; orange wheat blossom midge 874 DD above 5 °C (90% adult emergence); bertha armyworm 790 DD above 7 °C. Degree-days were computed from WorldClim monthly minimum and maximum temperatures with the single-sine method, for current climate and the mean of six CMIP6 models for 2041–2060 (SSP2-4.5). Other species are not yet parameterized.</li>
<li><b>Biotic requirement for beneficials.</b> Predators are mapped only where cropland and aphid prey habitat (English grain, bird cherry-oat, pea or cereal grass aphid at risk) occur.</li>
<li><b>Migrants.</b> Diamondback moth and aster leafhopper arrive on winds each year; the tool reports seasonal exposure of host crops rather than spread from a point.</li>
</ol>
<h2>Spread and crop impact</h2>
<p>The simulator starts the pest at a point you choose and lets it spread at a constant rate (km per year) through 10′ cells (≈ 18 × 11 km) where it can establish, with jumps of up to ≈ 40 km across unsuitable gaps. Each cell’s arrival year is its travel distance divided by the rate. The host-crop area reached is summed by year. Only cabbage seedpod weevil has a published spread rate (≈ 55 km/yr in Alberta); for the other pests the default rate is a placeholder to be set during the 2027 evaluation. Spread into the United States is not modelled.</p>
<h2>My farm</h2>
<p>The <b>My farm</b> tab summarizes all 22 insects for one place: a rural municipality (or municipal district or county), a town, your current location or a point clicked on the map. For a municipality it reports the share of its area at establishment risk on the 5′ maps; for a point or town, the class of the 10′ map cell. You can limit the list to the crops you grow. Nothing you enter leaves your browser.</p>
<ul>
<li><b>Documented in your province.</b> For each pest the tool shows whether provincial agriculture departments, the Canola Council of Canada, AAFC or published surveys document it in Alberta, Saskatchewan and Manitoba (sources checked in December 2026 and listed with each insect). Where an insect is documented in a province but the map shows no risk, the tool says so and treats the insect as possible there: the climate model under-predicts its Prairie range.</li>
<li><b>Prairie confidence.</b> Low if the climate model had fewer than 10 occurrence records in the Prairie farm zone, if most known Prairie records fall outside its predicted area, or if the insect is documented in (or arrives most years in) a Prairie province where less than 25% of that province’s farm zone is mapped at risk. Otherwise it equals the climate-model confidence, but no higher than moderate with fewer than 30 records in the Prairie farm zone.</li>
<li><b>Wheat midge scouting dates</b> use degree-days above 5 °C counted from 1 January, with 10, 50 and 90% adult emergence at 693, 784 and 874 degree-days (Elliott et al. 2009; Manitoba Agriculture). They are computed from 1970–2000 average monthly temperatures with the same single-sine method as the risk maps, assuming a constant daily rate within each month.</li>
<li><b>Municipal boundaries:</b> Statistics Canada 2021 census subdivisions (generalized copy hosted by AAFC).</li>
<li>The per-insect <b>Report a sighting</b> link to the IRIS Survey123 app stays switched off until a privacy review of the Survey123 results. Since v5, the <b>Report a pest</b> button in My farm opens the IRIS field survey on this site instead.</li>
</ul>
<h2>Limitations</h2>
<ul>
<li>All maps are preliminary; parameters will be reviewed with entomologists species by species in 2027.</li>
<li>Within the Prairie farm zone, host crops are widespread, so the host-crop requirement changes Prairie maps much less than it changes non-farm areas.</li>
<li>The v3 snowpack and snow-insulation formula use fixed constants (rain–snow split −1 to 3.3 °C, melt 3 mm per degree-day, snow density 0.25, insulation e-folding depth 16.7 cm); they are assumptions for review with entomologists. Refitted models still rest on GBIF records, which are opportunistic, and the Prairie hold-out test uses GBIF records too, not survey data.</li>
<li>Degree-days from monthly averages miss year-to-year and day-to-day variation; cold-winter survival, moisture (e.g. May–June rain for wheat midge emergence), natural enemies and management are not yet included.</li>
<li>The 1% host threshold and placeholder spread rates are adjustable assumptions.</li>
<li>Host-crop data cover Canada only.</li>
</ul>
<h2>Sources</h2>
<div id="refList"></div>`
},
fr: {
  skip: "Passer au contenu",
  ribbon: "Prototype v5 aux fins de discussion. Résultats préliminaires en attente de l’évaluation espèce par espèce en 2027; ne constitue pas un produit officiel du gouvernement du Canada.",
  tagline: "Système de renseignement sur les risques liés aux insectes · Risque d’établissement, propagation, cultures touchées et enquêtes (prototype v5)",
  tabMap: "Carte", tabSpread: "Propagation et cultures touchées", tabCompare: "Tout comparer", tabEval: "Année d’évaluation 2027", tabAbout: "À propos de la v5", tabSurveys: "Enquêtes",
  chooseInsect: "Choisir un insecte", chooseLayer: "Couche cartographique", choosePeriod: "Période",
  layRisk: "Risque d’établissement", layClim: "Climat seulement", layHost: "Culture hôte",
  perCur: "Actuel", perFut: "Années 2050",
  opacity: "Opacité", showExcl: "Montrer pourquoi des terres au climat favorable sont exclues", showNovel: "Afficher les zones de climat nouveau (extrapolation du modèle)",
  clickHint: "Cliquez sur la carte pour obtenir les valeurs à cet endroit.",
  pests: "Ravageurs", bens: "Insectes utiles", pest: "Ravageur", ben: "Utile", migrant: "Migrateur",
  conf: {High: "Confiance élevée (modèle climatique)", Moderate: "Confiance modérée (modèle climatique)", Low: "Confiance faible (modèle climatique)"},
  confShort: {High: "Élevée", Moderate: "Modérée", Low: "Faible"},
  kRisk: "de la zone agricole des Prairies à risque d’établissement actuellement", kRiskF: "de la zone agricole des Prairies à risque d’établissement dans les années 2050", kClim: "climat seulement : {p} %",
  kHost: "de culture hôte dans la zone à risque actuellement", kHostF: "de culture hôte dans la zone à risque dans les années 2050",
  hWhat: "Ce qu’ajoutent les cultures hôtes et les degrés-jours", hBio: "Données biologiques utilisées", hValid: "Modèle climatique",
  removed: "Terres au climat favorable au Canada (zone de la carte) retirées : {nohost} km² sans culture hôte, {cool} km² avec trop peu de degrés-jours{prey}.",
  removedPrey: ", {p} km² sans habitat de pucerons proies",
  climVsRisk: "Climat favorable : {a} km² → risque d’établissement : {b} km² (partie canadienne de la carte).",
  hostRow: "Cultures hôtes", ddRow: "Besoins en degrés-jours", ddNone: "Pas encore paramétré (évaluation 2027)", spreadRow: "Vitesse de propagation",
  spreadPub: "{r} km/an (publiée)", spreadPh: "Aucune vitesse publiée; la valeur par défaut de {r} km/an est provisoire",
  spreadNA: "Sans objet", preyRow: "Exigence biotique", preyTxt: "Habitat de pucerons proies (puceron des épis, du merisier à grappes, du pois ou des graminées à risque dans la cellule)",
  ddFmt: "{req} degrés-jours au-dessus de {base} °C{upper} ({what})", ddUpper: " (seuil supérieur {u} °C)",
  migrantNote: "Migrateur : les populations arrivent chaque année portées par les vents du sud. La carte montre où les insectes qui arrivent trouvent des cultures hôtes et des conditions favorables, et non où ils hivernent.",
  aucRow: "ASC (validation croisée spatiale)", cbiRow: "Indice de Boyce", recRow: "Enregistrements (Amérique du Nord)",
  verRow: "Version du modèle", verV3: "Modèle réajusté dans la v3 (décembre 2026), utilisé depuis la v4 : nouvelles mentions GBIF, aire de calibration de {km} km et cinq algorithmes : {w}", verV1: "Modèle v1 (non réajusté)", verV1kept: "Modèle v1 (un modèle réajusté dans la v3 a été évalué mais non retenu)",
  selRow: "Choix du modèle", selV1: "Modèle v1 : favorabilité prédite pour {c} % des {n} {ev}, avec {z} % de la zone agricole des Prairies au-dessus du seuil; habileté {k}.", selV3: "Modèle réajusté v3 : favorabilité prédite pour {c} % des {n} {ev}, avec {z} % {area} au-dessus du seuil; habileté {k}.",
  evName: {rec: "nouvelles mentions GBIF de la zone agricole des Prairies", mid: "sites de piégeage de Midgebusters ayant capturé des cécidomyies en 2026", prov: "mentions des Prairies mises de côté (test par province)", trans: "mentions des Prairies mises de côté (test de transfert)"},
  areaName: {rec: "de la zone agricole des Prairies", mid: "de la zone agricole des Prairies", prov: "des cellules tirées au hasard dans les provinces mises de côté", trans: "des cellules des Prairies tirées au hasard"},
  selEnd: {v3: "Le modèle réajusté de la v3 a la meilleure habileté et est utilisé.", v1: "Le modèle de la v1 a la meilleure habileté et est conservé.", tie: "Habiletés égales : le modèle de la v1 est conservé."},
  selDef: "Habileté = part des mentions indépendantes prédites favorables moins part de la zone jugée favorable; 0 signifie pas mieux que le hasard.",
  hoRow: "Test de transfert aux Prairies", hoTxt: "Réajusté sans aucune mention de l’Alberta, de la Saskatchewan ou du Manitoba : ASC {auc}; {cap} % des {n} mentions des Prairies mises de côté sont prédites favorables", hoNone: "Impossible : moins de 5 mentions dans les provinces des Prairies",
  ptRow: "Test par province des Prairies", ptTxt: "Réajusté sans une province des Prairies à la fois, en gardant les deux autres : {cap} % des {n} mentions mises de côté dans {np} province(s) sont prédites favorables ({bg} % des cellules échantillonnées dans la province mise de côté sont aussi prédites favorables)", ptNone: "Impossible : aucune province des Prairies ne compte 5 mentions ou plus",
  algName: {mx: "MaxEnt", rf: "forêt aléatoire", gam: "GAM", brt: "arbres de régression boostés", ann: "réseau de neurones"},
  legRisk: "Risque d’établissement", riskCls: ["", "Faible", "Modéré", "Élevé"],
  exclCls: ["Climat favorable, aucune culture hôte", "Culture hôte présente, trop peu de degrés-jours", "Aucun habitat de pucerons proies"],
  legClim: "Favorabilité climatique", climCls: ["Défavorable", "Faible", "Modérée", "Élevée"], legNovel: "Climat nouveau (extrapolation)",
  legHost: "Superficie de la culture hôte (% de la cellule)", hostCls: ["1–5 %", "5–15 %", "15–30 %", "≥ 30 %"],
  legSub: {cur: "Climat actuel (1970–2000)", fut: "2041–2060, SSP2-4.5, moyenne de 6 modèles climatiques"},
  legCanada: "Les données sur les cultures hôtes couvrent le Canada seulement; les zones des États-Unis sont vides dans les couches de risque et de cultures.",
  popTitle: "À cet endroit (cellule de 10′, ≈ 18 × 11 km)", popClim: "Favorabilité climatique", popRisk: "Risque d’établissement",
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
  cmpLede: "Part de la zone agricole des Prairies (cellules de l’Alberta, de la Saskatchewan et du Manitoba comptant au moins 10 % de terres cultivées) jugée favorable par le modèle climatique seul et à risque d’établissement lorsque la présence des cultures hôtes, des degrés-jours et, pour les insectes utiles, des pucerons proies est exigée. Climat actuel. Cliquez sur une ligne pour afficher l’insecte sur la carte.",
  cmpClim: "Climat seulement", cmpRisk: "Risque d’établissement", cmpAxis: "% de la zone agricole des Prairies",
  cmpNote: "La plus grande partie de la zone agricole des Prairies cultive les cultures hôtes; l’écart y est donc faible. L’exigence d’une culture hôte retire surtout des terres non agricoles comme la côte de la Colombie-Britannique et la forêt boréale (voir la carte).",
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
  why: {lowConf: "modèle climatique de faible confiance", prFail: "la plupart des enregistrements connus des Prairies prédits défavorables", fewNA: "moins de 30 enregistrements nord-américains", novel: "≥ 5 % de la zone agricole a un climat nouveau en 2050", ddDone: "seuil de degrés-jours tiré de la littérature", ddTodo: "aucun paramètre de degrés-jours pour l’instant", hostDraft: "couche provisoire de cultures hôtes ajoutée dans la v2", midge: "sites de pièges de Midgebusters utilisés pour une vérification globale", pubRate: "vitesse de propagation publiée disponible", noRate: "aucune vitesse de propagation publiée", migr: "migrateur – propagation à partir d’un point sans objet", benef: "insecte utile – propagation non modélisée", none: "aucune donnée pour l’instant", v3preds: "réajusté dans la v3 (nouvelles mentions GBIF, aire de calibration de 200 km, cinq algorithmes)", v3ho: "réussit les tests indépendants sur les Prairies (≥ 50 % des mentions des Prairies mises de côté captées)", v3hoFail: "échoue au test de transfert aux Prairies : sans les mentions des Prairies, moins de la moitié d’entre elles sont prédites favorables; la carte des Prairies repose donc sur les mentions des Prairies utilisées pour l’ajustement", v3ptFail: "échoue au test par province des Prairies : moins de la moitié des mentions d’une province mise de côté sont prédites favorables", v4kept: "réajusté dans la v3; le modèle de la v1 a fait aussi bien ou mieux sur des mentions indépendantes des Prairies et est conservé", selOk: "le modèle de la v1 et le modèle réajusté de la v3 comparés sur des mentions indépendantes des Prairies; le modèle utilisé les prédit mieux que le hasard", selNone: "ni le modèle de la v1 ni le modèle réajusté de la v3 ne prédit les mentions indépendantes des Prairies mieux que le hasard"},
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
  contacts: 'Chercheur principal : M. Tyler Wist, Agriculture et Agroalimentaire Canada, Saskatoon · <a href="mailto:Tyler.Wist@agr.gc.ca">Tyler.Wist@agr.gc.ca</a> · <a href="tel:+13062512592">306-251-2592</a> &nbsp;|&nbsp; Développeur principal : M. Vivek Srivastava · <a href="mailto:viveksrivastava09@gmail.com">viveksrivastava09@gmail.com</a>',
  footer: "Prototype IRIS v5 · Agriculture et Agroalimentaire Canada et Université de la Colombie-Britannique · Financé par le Fonds de développement agricole de la Saskatchewan et des cofinanceurs. Fond de carte : Esri, HERE, Garmin, © contributeurs d’OpenStreetMap. Climat : WorldClim 2.1 (CMIP6). Cultures : Densité spatiale des principales cultures d’AAC; Statistique Canada, tableau 32-10-0359-01. Limites : subdivisions de recensement de 2021 de Statistique Canada. Occurrences : GBIF et relevés de partenaires.",
  caveat: {
    CGA: "Confiance faible : seulement 78 enregistrements, tous du nord-ouest Pacifique des États-Unis. Le modèle climatique ne couvre presque aucune superficie de céréales des Prairies; utilisez la base « culture hôte + degrés-jours » dans le simulateur.",
    OWBM: "Seulement 7 des enregistrements utilisés proviennent d’Amérique du Nord. Sur les 93 sites de piégeage de Midgebusters où des cécidomyies ont été capturées en 2026, la carte en juge 89 (96 %) favorables, avec 87 % de la zone agricole des Prairies jugée favorable; les 4 sites manqués sont dans le sud et le centre-sud de l’Alberta. Un modèle réajusté dans la v3 jugeait toute la zone agricole favorable et ne pouvait pas être évalué; ce modèle de la v1 est donc conservé.",
    CSW: "Le modèle climatique (surtout des enregistrements européens) ne juge presque aucune partie des Prairies favorable, bien que le charançon soit établi dans le sud de l’Alberta et de la Saskatchewan. Le simulateur utilise donc par défaut la base « culture hôte + degrés-jours », avec la vitesse publiée d’environ 55 km/an. Un modèle réajusté dans la v3 avec les mentions de 1990 à 2026 n’a pas fait mieux (aucune des 7 mentions des Prairies mises de côté prédite favorable); ce modèle de la v1 est donc conservé.",
    CLB: "Le modèle climatique ne couvre qu’environ 7 % de la superficie de céréales des Prairies, bien que le criocère soit présent dans les trois provinces des Prairies; comparez les deux bases dans le simulateur. Un modèle réajusté dans la v3 a fait moins bien (aucune des 22 mentions des Prairies mises de côté prédite favorable), alors que ce modèle de la v1 a jugé favorables 5 des 6 mentions des Prairies qu’il n’avait jamais utilisées; il est donc conservé.",
    SYR: "Groupe de niveau famille. La v3 a ajouté 1 451 enregistrements des Prairies (aucun dans la v1) et juge favorable 30 % de la zone agricole des Prairies (Manitoba 94 %, Alberta 23 %, Saskatchewan 17 %). Confiance faible : ASC en validation croisée de 0,66, et le test par province capte 59 % des enregistrements mis de côté, contre 46 % des cellules des Prairies tirées au hasard.",
    CHR: "Groupe de niveau famille (chrysopes vertes); le modèle échoue à la vérification des enregistrements des Prairies. Un modèle réajusté dans la v3 jugeait une plus grande partie de la zone favorable, mais n’a prédit favorable aucune des 149 mentions des Prairies mises de côté; ce modèle de la v1 juge favorables 13 % des nouvelles mentions des Prairies, avec 4 % de la zone jugée favorable; il est donc conservé.",
    NAB: "Groupe de niveau genre (Nabis spp.).", ORI: "Groupe de niveau genre (Orius spp.).",
    DBM: "La fausse-teigne des crucifères arrive chaque printemps avec les vents du sud; le modèle climatique reflète des populations résidentes, rares dans les Prairies.",
    ALH: "Les populations de cicadelles de l’aster dans les Prairies sont en grande partie migratrices. Ce modèle de la v1 et un modèle réajusté dans la v3 jugent tous deux favorable toute la zone agricole des Prairies; aucun ne distingue donc les endroits dans les Prairies. Le modèle de la v1 est conservé.",
    HAX: "Espèce introduite. La v3 juge favorable 6 % de la zone agricole des Prairies, surtout au Manitoba (35 %). Réajusté sans le Manitoba, le modèle capte 4 des 26 enregistrements du Manitoba; la confiance pour les Prairies est donc faible.", C7: "Espèce introduite.",
    LYG: "Depuis la v3, la carte couvre le genre Lygus (toutes les espèces). Elle juge favorable 93 % de la zone agricole des Prairies. Les enregistrements des Prairies mis de côté sont captés (93 %), mais la plupart des cellules des Prairies tirées au hasard le sont aussi (92 %); la carte ne distingue donc pas les endroits à risque plus ou moins élevé dans les Prairies."
  },
  tabFarm: "Ma ferme",
  fmTitle: "Ma ferme : le risque lié aux insectes là où vous cultivez",
  fmIntro: "Trouvez votre municipalité ou votre ville, utilisez votre position ou cliquez sur la carte. L’outil énumère les ravageurs de vos cultures avec leur risque d’établissement actuel et dans les années 2050, indique si leur présence est documentée dans votre province et donne les dates de dépistage de la cécidomyie du blé.",
  fmFind: "Trouver une municipalité, une ville ou des coordonnées", fmFindPh: "p. ex. Sherwood No. 159, ou 50.45, -104.61",
  fmGeo: "Utiliser ma position", fmGeoBusy: "Recherche de votre position…", fmGeoErr: "Votre position n’a pas pu être déterminée. Faites une recherche ou cliquez sur la carte.",
  fmBadFind: "Introuvable. Choisissez un nom dans la liste ou tapez latitude, longitude (p. ex. 50.45, -104.61).",
  fmPrivacy: "Votre position reste dans ce navigateur : elle n’est ni transmise, ni enregistrée, ni ajoutée à l’adresse de la page.",
  fmReport: "Signaler un ravageur",
  fmReportNote: "Vous avez vu un ravageur dans votre champ? Envoyez un rapport au moyen de l’enquête de terrain IRIS (onglet Enquêtes). L’emplacement choisi ici n’est pas transmis au formulaire; vous indiquez l’emplacement du rapport dans le formulaire lui-même.",
  fmGrow: "Je cultive (ne cochez rien pour voir tous les ravageurs)",
  crops: {wheat: "Blé", ocer: "Orge, avoine ou autres céréales", canola: "Canola", mustard: "Moutarde", pulses: "Légumineuses à grain (pois, lentilles, haricots)", forage: "Légumineuses fourragères et foin"},
  fmClickHint: "Cliquez sur la carte pour choisir un endroit.", fmNoLoc: "Choisissez un endroit pour voir les insectes qui s’y trouvent.",
  fmPoint: "Point {lat}° N, {lon}° O", fmMine: "Votre position",
  fmCell: "Valeurs de la cellule de 10′ (≈ 18 × 11 km) qui contient ce point.",
  fmMuniLine: "{type}, {prov} · {a} km² · {fz} % dans la zone agricole des Prairies",
  fmMuniNote: "Les parts sont calculées sur la superficie de la municipalité, à partir des cartes de 5′ (cellules d’environ 9 × 6 km).",
  fmTownNote: "Valeurs de la cellule de 10′ (≈ 18 × 11 km) qui contient cet endroit.",
  fmOutside: "Cet endroit est hors de l’Alberta, de la Saskatchewan et du Manitoba. La présence provinciale ne couvre que les provinces des Prairies.",
  fmPests: "Ravageurs de vos cultures", fmPestsAll: "Ravageurs (toutes les cultures)", fmBens: "Ennemis naturels (insectes utiles)", fmNone: "Aucun des 13 ravageurs cartographiés ne s’attaque aux cultures cochées.",
  fmNow: "Actuel", fmFut: "Années 2050", fmHost: "{host} : {p} % de {where}", fmWhereCell: "la cellule", fmWhereMuni: "la superficie",
  fmShow: "Afficher sur la carte", fmMore: "Détails, sources et liens", fmPrint: "Imprimer ou enregistrer en PDF", fmClear: "Effacer",
  fmAtRisk: "À risque sur {p} % de la superficie", fmHM: "modéré ou élevé sur {q} %",
  fmPossible: "Possible : présence documentée {inprov}",
  fmPossibleX: "La carte n’indique aucun risque ici, mais la présence de cet insecte est documentée {inprov}; le modèle sous-estime son aire. Considérez-le comme possible partout où sa culture hôte est cultivée.",
  rsn: ["Climat défavorable", "", "", "", "Aucune culture hôte", "Trop peu de degrés-jours", "Aucun habitat de pucerons proies"], fmNoData: "Aucune donnée",
  known: {P: "Présence documentée {inprov}", S: "Arrive la plupart des années ({prov})", R: "Signalé {inprov}, non établi", N: "Non signalé au Canada", X: "Situation {inprov} pas encore compilée"},
  provName: {AB: "Alberta", SK: "Saskatchewan", MB: "Manitoba"}, provIn: {AB: "en Alberta", SK: "en Saskatchewan", MB: "au Manitoba"},
  pc: {High: "Confiance pour les Prairies : élevée", Moderate: "Confiance pour les Prairies : modérée", Low: "Confiance pour les Prairies : faible"},
  pcShort: {High: "Élevée", Moderate: "Modérée", Low: "Faible"},
  pcWhy: {few: "seulement {n} enregistrements dans la zone agricole des Prairies", none: "aucun enregistrement dans la zone agricole des Prairies", prFail: "la plupart des enregistrements connus des Prairies se trouvent hors de la zone prédite", missed: "présence documentée {inprov}, mais seulement {p} de la zone agricole de cette province est cartographiée à risque", capped: "moins de {n} enregistrements dans la zone agricole des Prairies, donc au plus modérée", ok: "identique à la confiance propre du modèle climatique; aucun signal d’alerte pour les Prairies"},
  pct: "{p} %",
  pctZoneProv: "Zone agricole à risque (carte, actuel)",
  hPrairie: "Dans les Prairies", hLinks: "Fiches, prévisions et seuils", provLink: "Page provinciale sur les insectes : ",
  underNote: "Présence documentée {inprov}, mais la carte y montre peu ou pas de risque. Le modèle sous-estime l’aire de cet insecte dans les Prairies : considérez-le comme possible partout où sa culture hôte est cultivée.",
  srcLabel: "Sources : ", extLang: " (en anglais)",
  rpBtn: "Signaler une observation", rpNote: "Ouvre le relevé de terrain IRIS (Survey123) dans un nouvel onglet.",
  mdTitle: "Cécidomyie du blé : quand dépister",
  mdDates: "Émergence des adultes au cours d’une année moyenne : 10 % ≈ {a} · 50 % ≈ {b} · 90 % ≈ {c}.",
  mdFut: "Climat des années 2050 : 50 % ≈ {b} ({d} jours plus tôt).",
  mdScout: "Le blé est vulnérable à partir du moment où les épis deviennent visibles à l’ouverture de la gaine jusqu’à la mi-floraison. Inspectez les champs chaque jour pendant cette période, en soirée, quand les femelles pondent, et plusieurs soirs de suite.",
  mdNote: "Les dates reposent sur les degrés-jours au-dessus de 5 °C cumulés depuis le 1er janvier (émergence de 10, 50 et 90 % à 693, 784 et 874) et sur les températures moyennes de 1970–2000; les dates réelles varient d’une année à l’autre. L’émergence peut être irrégulière et retardée là où il tombe moins de 20 mm de pluie en mai. Suivez les rapports de piégeage de votre province pour la saison en cours.",
  mdNA: "Les dates de la cécidomyie du blé ne sont pas disponibles ici.",
  prTitle: "Sommaire IRIS du risque lié aux insectes", prMade: "Produit le {d} avec IRIS v5 (prototype, résultats préliminaires; ne constitue pas un produit officiel du gouvernement du Canada).",
  prCrops: "Cultures : {c}", prAll: "toutes les cultures cartographiées",
  prTh: {insect: "Insecte", now: "Actuel", fut: "Années 2050", status: "Situation {inprov}", statusX: "Situation", conf: "Confiance pour les Prairies"},
  prMuniKey: "Actuel et années 2050 : part de la superficie de la municipalité à risque (entre parenthèses : risque modéré ou élevé).",
  prPoss: "Possible †", prPossKey: "† La carte n’indique aucun risque ici, mais la présence de cet insecte est documentée {inprov}; le modèle sous-estime son aire. Considérez-le comme possible partout où sa culture hôte est cultivée.",
  knownS: {P: "Présence documentée", S: "Migrateur, la plupart des années", R: "Signalé, non établi", N: "Non signalé au Canada", X: "Pas encore compilée"},
  prMore: "Fiches, seuils et sources pour chaque insecte : onglet « Ma ferme », « Détails, sources et liens ».",
  prCaveat: "Le risque d’établissement signifie que le modèle climatique juge le secteur favorable, que la culture hôte y est cultivée et, lorsque connu, qu’il y a assez de degrés-jours. Ce n’est pas une prévision d’infestation ou de dommages. À utiliser avec le dépistage au champ et les seuils économiques provinciaux.",
  thPrConf: "Confiance pour les Prairies", cmpStar: "confiance faible pour les Prairies",
  csdType: {RM: "Municipalité rurale", MU: "Municipalité", MD: "District municipal ou comté", SA: "Zone spéciale", SM: "Municipalité spécialisée", ID: "District d’amélioration", LGD: "District d’administration locale", NO: "Non organisé", RGM: "Municipalité régionale", CY: "Cité", T: "Ville", VL: "Village", SV: "Village estival", RV: "Village de villégiature", NV: "Village nordique", NH: "Hameau nordique", IRI: "Réserve indienne", "S-É": "Établissement indien"},
  about: `<h1>À propos d’IRIS v5</h1>
<p class="lede">IRIS v5 combine les modèles climatiques avec des connaissances sur les cultures et la biologie (ajoutées dans la v2) afin que les cartes montrent où chaque insecte pourrait s’établir sur les terres agricoles, comment il pourrait se propager à partir d’un seul point d’introduction et quelle superficie cultivée il pourrait atteindre. Tous les résultats sont préliminaires et seront évalués espèce par espèce en 2027. La v5 réunit aussi dans le même outil l’enquête de terrain IRIS et l’enquête Midgebusters par pièges pour la cécidomyie du blé, avec leurs résultats.</p>
<h2>Ce qu’ajoute la v5</h2>
<p>La v5 conserve sans changement les modèles climatiques, les cartes et les outils de la v4, et ajoute un onglet <b>Enquêtes</b> (le bouton en haut à droite) :</p>
<ul>
<li><b>Enquête de terrain IRIS.</b> Les mêmes questions que dans l’application Survey123 d’IRIS : emplacement, culture, un ravageur par rapport avec une photo, insectes utiles et coordonnées facultatives, en français et en anglais. Les emplacements exacts ne sont jamais publiés.</li>
<li><b>Résultats IRIS.</b> Rapports regroupés en hexagones de 50 km, avec des dénombrements par ravageur, culture, insecte utile et mois. Les rapports de 2026 proviennent de l’application Survey123; les rapports envoyés au moyen de ce site Web s’afficheront en direct dès l’ouverture des soumissions en ligne.</li>
<li><b>Enquête Midgebusters.</b> Les champs d’inscription des pièges et de saisie des relevés du tableur Midgebusters (nom du site, emplacement, opérateur, date d’installation, variété et refuge; date du relevé, nombre de cécidomyies, stade Zadoks, dénombrements sur les épis et dates des échantillons), avec les instructions de piégeage.</li>
<li><b>Résultats Midgebusters.</b> La saison 2026 (96 pièges, 651 relevés, 59 174 cécidomyies du blé) sous forme de moyennes par piège pour la saison et par semaine, en hexagones de 50 km, avec la courbe de vol hebdomadaire et les captures selon le stade de la culture.</li>
<li>Un bouton <b>Signaler un ravageur</b> dans l’onglet <b>Ma ferme</b>, qui ouvre l’enquête de terrain IRIS. L’emplacement choisi dans Ma ferme n’est pas transmis au formulaire.</li>
</ul>
<p>Les soumissions sont conservées dans un tableur de projet privé que l’équipe IRIS peut télécharger en format CSV ou Excel. Les soumissions en ligne sont ouvertes : les formulaires envoient vos réponses directement dans ce tableur.</p>
<h2>Équipe du projet et personnes-ressources</h2>
<ul>
<li>Chercheur principal : M. Tyler Wist, Agriculture et Agroalimentaire Canada, Saskatoon · <a href="mailto:Tyler.Wist@agr.gc.ca">Tyler.Wist@agr.gc.ca</a> · <a href="tel:+13062512592">306-251-2592</a></li>
<li>Développeur principal : M. Vivek Srivastava · <a href="mailto:viveksrivastava09@gmail.com">viveksrivastava09@gmail.com</a></li>
</ul>
<h2>Ce que change la v4</h2>
<p>La v4 a fixé les modèles climatiques définitifs, que la v5 conserve sans changement. Pour chaque insecte, elle utilise le modèle climatique qui a les meilleures preuves indépendantes dans les Prairies, et elle conserve toutes les fonctions de la v3 : la carte, Ma ferme, la propagation et les cultures touchées, le tableau comparatif, le suivi de l’évaluation 2027 et cette page.</p>
<p>Huit modèles climatiques ont été réajustés dans la v3 (section suivante). La v4 compare chaque modèle réajusté à son modèle de la v1 sur des mentions des Prairies que le modèle n’a pas utilisées. <b>Habileté dans les Prairies</b> = part de ces mentions prédites favorables moins part de la zone jugée favorable; une carte qui juge tout favorable obtient donc zéro. Pour la v1, les mentions sont les mentions GBIF de la zone agricole des Prairies que la v1 n’a jamais utilisées (pour la cécidomyie du blé, les sites de piégeage de Midgebusters où des cécidomyies ont été capturées en 2026). Pour le modèle réajusté de la v3, ce sont les mentions du test par province. Le modèle réajusté ne remplace celui de la v1 que si son habileté est plus élevée; en cas d’égalité, la v1 est conservée. Les 14 autres insectes n’ont pas été réajustés et utilisent leur modèle de la v1.</p>
<div class="tablev"><table>
<thead><tr><th>Insecte</th><th>Habileté v1</th><th>Habileté du modèle réajusté v3</th><th>Utilisé dans la v4</th></tr></thead>
<tbody>
<tr data-sel="CSW"><td>Charançon de la silique</td><td class="n">0,0</td><td class="n">0,0</td><td>v1 (égalité)</td></tr>
<tr data-sel="CLB"><td>Criocère des céréales</td><td class="n">+75,0</td><td class="n">0,0</td><td>v1</td></tr>
<tr data-sel="OWBM"><td>Cécidomyie du blé</td><td class="n">+9,0</td><td class="n">0,0</td><td>v1</td></tr>
<tr data-sel="ALH"><td>Cicadelle de l’aster</td><td class="n">0,0</td><td class="n">0,0</td><td>v1 (égalité)</td></tr>
<tr data-sel="LYG"><td>Punaises Lygus</td><td class="n">−3,1</td><td class="n">+0,4</td><td>modèle réajusté v3</td></tr>
<tr data-sel="HAX"><td>Coccinelle asiatique multicolore</td><td class="n">+3,1</td><td class="n">+12,9</td><td>modèle réajusté v3</td></tr>
<tr data-sel="SYR"><td>Syrphes</td><td class="n">0,0</td><td class="n">+13,0</td><td>modèle réajusté v3</td></tr>
<tr data-sel="CHR"><td>Chrysopes vertes</td><td class="n">+9,1</td><td class="n">−0,1</td><td>v1</td></tr>
</tbody></table></div>
<p>Les preuves sont minces. Certains insectes ont peu de mentions indépendantes (3 pour le charançon de la silique, 5 pour la cicadelle de l’aster, 6 pour le criocère des céréales), et les petits écarts, comme pour les punaises Lygus, ne dépassent pas le bruit. Pour les punaises Lygus, le modèle réajusté de la v3 couvre aussi tout le genre, soit le complexe de ravageurs des Prairies, alors que la v1 ne couvrait que la punaise terne. La confiance pour les Prairies indiquée sur chaque fiche d’insecte s’applique toujours.</p>
<h2>Ce qu’a changé le réajustement de la v3</h2>
<p>La validation de décembre 2026 a relevé huit modèles climatiques contredits par les mentions provinciales, qui échouaient à la vérification des mentions des Prairies ou qui ne pouvaient pas être testés dans les Prairies : charançon de la silique, criocère des céréales, cécidomyie du blé, coccinelle asiatique multicolore, chrysopes vertes, syrphes, cicadelle de l’aster et punaises Lygus. La v3 réajuste ces huit modèles. Les 14 autres modèles climatiques sont inchangés depuis la v1. Les cultures hôtes, les degrés-jours, le simulateur de propagation et l’onglet Ma ferme fonctionnent comme dans la v2.</p>
<ul>
<li><b>Plus de données nord-américaines.</b> Des mentions de 1990 à 2026 pour le Canada et les États-Unis ont été ajoutées à partir du GBIF aux mentions de la v1 (une mention par cellule de 5′). Des mentions des Prairies ont ainsi été ajoutées pour sept des huit insectes (aucune pour la cécidomyie du blé), surtout pour les syrphes : 1 451 cellules dans les provinces des Prairies, contre aucune dans la v1. Le modèle Lygus couvre maintenant le genre <i>Lygus</i> (toutes les espèces), soit le complexe de ravageurs du canola des Prairies, et non plus la seule punaise terne.</li>
<li><b>Température hivernale sous la neige.</b> La v1 utilisait la température de l’air du mois le plus froid (bio6 de WorldClim), qui surestime le froid subi par les insectes hivernant dans le sol ou la litière sous la neige. La v3 estime le couvert de neige mensuel à partir des températures et des précipitations de WorldClim (partage pluie-neige et fonte par degrés-jours) et atténue le minimum hivernal sous la neige, l’isolation étant presque complète sous 50 cm de neige. Les degrés-jours au-dessus de 5 °C, le couvert de neige maximal et les pluies de mai à août sont aussi offerts aux modèles. La température de l’air bio6 n’est plus utilisée. La cicadelle de l’aster, migratrice, reçoit un modèle d’habitat estival sans variable hivernale.</li>
<li><b>Aire de calibration réduite.</b> Les points de fond sont tirés à moins de 200 km des mentions (v1 : 500 km), pondérés par la densité de l’ensemble des mentions d’insectes du GBIF pour corriger l’inégalité de l’échantillonnage.</li>
<li><b>Cinq algorithmes.</b> MaxEnt, forêt aléatoire, GAM, arbres de régression boostés et réseau de neurones artificiels. Chacun est pondéré selon son ASC en validation croisée; les algorithmes sous 0,7 sont écartés (si aucun n’atteint 0,7, tous ceux au-dessus de 0,5 sont conservés). La fiche de chaque insecte réajusté indique les poids.</li>
<li><b>Deux tests indépendants sur les Prairies.</b> Test de transfert : chaque modèle réajusté a été ajusté de nouveau sans aucune mention de l’Alberta, de la Saskatchewan ou du Manitoba, puis évalué sur ces mentions. Il vérifie si la niche climatique apprise ailleurs s’applique aux Prairies. Test par province : le modèle final a été ajusté de nouveau sans une province des Prairies à la fois, en gardant les deux autres, puis évalué sur la province qu’il n’avait pas vue. Les deux tests exigent au moins 5 mentions. La fiche de l’insecte présente les deux résultats pour les trois modèles réajustés utilisés dans la v4.</li>
</ul>
<p>Les ASC en validation croisée de la v3 et de la v1 ne sont pas directement comparables. Avec une aire de calibration plus petite, le fond ressemble davantage au climat des mentions, ce qui abaisse l’ASC sans rendre la carte moins bonne.</p>
<h2>Pourquoi une v2</h2>
<p>Les cartes de la v1 reposaient sur le climat seulement. Le climat peut convenir à un insecte là où sa culture hôte n’est pas cultivée – par exemple, le modèle climatique jugeait la région de Vancouver favorable à la cécidomyie du blé, même si on n’y cultive presque pas de blé. La v2 exige aussi la présence de la culture hôte (et d’autres conditions biologiques).</p>
<h2>Construction du risque d’établissement</h2>
<ol>
<li><b>Favorabilité climatique</b> selon les modèles climatiques d’ensemble d’IRIS (WorldClim 2.1, 5′) : modèles de la v1 (MaxEnt, forêt aléatoire, GAM) pour 19 insectes et modèles réajustés de la v3 (cinq algorithmes) pour trois (syrphes, coccinelle asiatique multicolore, punaises Lygus), choisis comme décrit ci-dessus, classée avec le seuil du 10e centile.</li>
<li><b>Cultures hôtes.</b> Chaque ravageur est associé à ses cultures hôtes (p. ex. le blé pour la cécidomyie; le canola et la moutarde pour les altises, la légionnaire bertha, la fausse-teigne des crucifères et le charançon de la silique; les céréales pour les pucerons des céréales et le criocère; les légumineuses et les fourrages pour le puceron du pois). La superficie de chaque culture par cellule de 5′ (≈ 9 × 6 km) a été estimée en répartissant la superficie ensemencée de chaque province selon Statistique Canada (moyenne 2023–2025) en proportion de la Densité spatiale des principales cultures d’AAC (Inventaire annuel des cultures 2009–2025, 230 m). Une cellule héberge la culture si celle-ci couvre au moins 1 % de la cellule (≈ 50 ha).</li>
<li><b>Degrés-jours.</b> Lorsque des données de développement publiées existent, une cellule doit accumuler assez de chaleur au cours d’une année moyenne pour compléter le stade clé : altise des crucifères 456 DJ au-dessus de 11 °C; puceron des épis 136,8 DJ au-dessus de 4 °C (seuil supérieur 24,6 °C); puceron du pois 150,4 DJ au-dessus de 2,4 °C (seuil 28 °C); criocère des céréales 553 DJ au-dessus de 7 °C; cécidomyie du blé 874 DJ au-dessus de 5 °C (émergence de 90 % des adultes); légionnaire bertha 790 DJ au-dessus de 7 °C. Les degrés-jours ont été calculés à partir des températures mensuelles minimales et maximales de WorldClim par la méthode du sinus simple, pour le climat actuel et la moyenne de six modèles CMIP6 pour 2041–2060 (SSP2-4.5). Les autres espèces ne sont pas encore paramétrées.</li>
<li><b>Exigence biotique des insectes utiles.</b> Les prédateurs sont cartographiés seulement là où se trouvent des terres cultivées et un habitat de pucerons proies (puceron des épis, du merisier à grappes, du pois ou des graminées à risque).</li>
<li><b>Migrateurs.</b> La fausse-teigne des crucifères et la cicadelle de l’aster arrivent chaque année avec les vents; l’outil indique l’exposition saisonnière des cultures hôtes plutôt qu’une propagation à partir d’un point.</li>
</ol>
<h2>Propagation et cultures touchées</h2>
<p>Le simulateur place le ravageur au point choisi et le laisse se propager à vitesse constante (km par an) dans les cellules de 10′ (≈ 18 × 11 km) où il peut s’établir, avec des sauts d’au plus ≈ 40 km au-dessus d’espaces défavorables. L’année d’arrivée de chaque cellule correspond à la distance parcourue divisée par la vitesse. La superficie de cultures hôtes atteinte est additionnée par année. Seul le charançon de la silique a une vitesse de propagation publiée (≈ 55 km/an en Alberta); pour les autres ravageurs, la valeur par défaut est provisoire et sera établie lors de l’évaluation 2027. La propagation aux États-Unis n’est pas modélisée.</p>
<h2>Ma ferme</h2>
<p>L’onglet <b>Ma ferme</b> résume les 22 insectes pour un endroit : une municipalité rurale (ou un district municipal ou un comté), une ville, votre position actuelle ou un point cliqué sur la carte. Pour une municipalité, il indique la part de sa superficie à risque d’établissement selon les cartes de 5′; pour un point ou une ville, la classe de la cellule de 10′. Vous pouvez limiter la liste aux cultures que vous pratiquez. Rien de ce que vous entrez ne quitte votre navigateur.</p>
<ul>
<li><b>Présence documentée dans votre province.</b> Pour chaque ravageur, l’outil indique si les ministères provinciaux de l’Agriculture, le Conseil canadien du canola, AAC ou des relevés publiés en documentent la présence en Alberta, en Saskatchewan et au Manitoba (sources consultées en décembre 2026 et indiquées pour chaque insecte). Lorsque la présence d’un insecte est documentée dans une province mais que la carte n’y montre aucun risque, l’outil le signale et considère l’insecte comme possible : le modèle climatique sous-estime son aire dans les Prairies.</li>
<li><b>Confiance pour les Prairies.</b> Faible si le modèle climatique comptait moins de 10 enregistrements dans la zone agricole des Prairies, si la plupart des enregistrements connus des Prairies sont hors de la zone prédite, ou si la présence de l’insecte est documentée (ou s’il arrive la plupart des années) dans une province des Prairies dont moins de 25 % de la zone agricole est cartographiée à risque. Sinon, elle égale la confiance du modèle climatique, sans dépasser « modérée » s’il y a moins de 30 enregistrements dans la zone agricole des Prairies.</li>
<li><b>Les dates de dépistage de la cécidomyie du blé</b> reposent sur les degrés-jours au-dessus de 5 °C cumulés depuis le 1er janvier, avec une émergence de 10, 50 et 90 % des adultes à 693, 784 et 874 degrés-jours (Elliott et al. 2009; Agriculture Manitoba). Elles sont calculées à partir des températures mensuelles moyennes de 1970–2000 avec la même méthode du sinus simple que les cartes de risque, en supposant un taux quotidien constant au cours de chaque mois.</li>
<li><b>Limites municipales :</b> subdivisions de recensement de 2021 de Statistique Canada (copie généralisée hébergée par AAC).</li>
<li>Le lien <b>Signaler une observation</b> propre à chaque insecte, vers l’application Survey123 d’IRIS, reste désactivé jusqu’à un examen de la confidentialité des résultats de Survey123. Depuis la v5, le bouton <b>Signaler un ravageur</b> de Ma ferme ouvre plutôt l’enquête de terrain IRIS sur ce site.</li>
</ul>
<h2>Limites</h2>
<ul>
<li>Toutes les cartes sont préliminaires; les paramètres seront revus avec les entomologistes espèce par espèce en 2027.</li>
<li>Dans la zone agricole des Prairies, les cultures hôtes sont répandues; l’exigence d’une culture hôte modifie donc beaucoup moins les cartes des Prairies que celles des zones non agricoles.</li>
<li>Le couvert de neige et la formule d’isolation de la v3 reposent sur des constantes fixes (partage pluie-neige de −1 à 3,3 °C, fonte de 3 mm par degré-jour, densité de la neige 0,25, profondeur d’atténuation 16,7 cm); ce sont des hypothèses à examiner avec les entomologistes. Les modèles réajustés reposent toujours sur des mentions du GBIF, qui sont opportunistes, et le test sur les Prairies utilise aussi des mentions du GBIF, et non des données de relevés.</li>
<li>Les degrés-jours calculés à partir de moyennes mensuelles ne tiennent pas compte de la variation d’une année ou d’un jour à l’autre; la survie hivernale, l’humidité (p. ex. la pluie de mai et juin pour l’émergence de la cécidomyie), les ennemis naturels et les pratiques de gestion ne sont pas encore inclus.</li>
<li>Le seuil de 1 % pour la présence de l’hôte et les vitesses de propagation provisoires sont des hypothèses modifiables.</li>
<li>Les données sur les cultures hôtes couvrent le Canada seulement.</li>
</ul>
<h2>Sources</h2>
<div id="refList"></div>`
}};
