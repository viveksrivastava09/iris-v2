/* IRIS v6 – interface text, English and French.
   French is a working draft and must be reviewed by AAFC Translation Services before public release. */
window.IRIS_I18N = {
en: {
  skip: "Skip to content",
  ribbon: "Prototype v6 for discussion. Preliminary results awaiting species-by-species evaluation in 2027; not an official Government of Canada product.",
  tagline: "Insect Risk Intelligence System · Establishment risk, spread, crop impact and surveys (v6 prototype)",
  tabMap: "Map", tabSpread: "Spread & crop impact", tabCompare: "Compare all", tabEval: "Evaluation year 2027", tabAbout: "About v6", tabSurveys: "Surveys",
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
  verRow: "Model",
  verV6: "v6 biomod2 ensemble (December 2026): {n} models from GLM, GAM, MaxNet, boosted regression trees and random forest; selection rule: {rule}",
  ruleName: {"calib07": "calibration TSS ≥ 0.7", "valid04": "held-out TSS ≥ 0.4 (spatial block cross-validation)"},
  verPub: "Published model: {cite}",
  pubMethodRow: "Published method",
  pubFutRow: "Future map",
  pubWhyRow: "Why the published map is shown",
  pubWhy: "The v6 model disagreed with the published map (κ {k}; {z}% of the Prairie farm zone suitable), so the published map is shown (PROTOCOL R10).",
  ensRow: "Ensemble fit (all records)",
  ensTxt: "TSS {tss} · AUC {auc} · Boyce {cbi}",
  hoV6Row: "Held-out TSS by algorithm (5 spatial blocks)",
  algV6: {"GLM": "GLM", "GAM": "GAM", "MAXNET": "MaxNet", "GBM": "boosted trees", "RF": "random forest"},
  r6Row: "Model selection",
  r6Fail: "No model reached the selection threshold; the ensemble uses the best quarter of models by held-out TSS, and the climate model is rated Low confidence.",
  predRow: "Predictors (share of importance)",
  varName: {"bio1": "Annual mean temperature", "bio2": "Mean diurnal temperature range", "bio3": "Isothermality", "bio4": "Temperature seasonality", "bio5": "Maximum temperature of the warmest month", "bio6": "Minimum temperature of the coldest month", "bio7": "Annual temperature range", "bio8": "Mean temperature of the wettest quarter", "bio9": "Mean temperature of the driest quarter", "bio10": "Mean temperature of the warmest quarter", "bio11": "Mean temperature of the coldest quarter", "bio12": "Annual precipitation", "bio13": "Precipitation of the wettest month", "bio14": "Precipitation of the driest month", "bio15": "Precipitation seasonality", "bio16": "Precipitation of the wettest quarter", "bio17": "Precipitation of the driest quarter", "bio18": "Precipitation of the warmest quarter", "bio19": "Precipitation of the coldest quarter", "tsub": "Winter minimum temperature under snow", "gdd5": "Growing degree-days above 5 °C", "swe": "Maximum snowpack (water equivalent)", "pgs": "Growing-season precipitation (May–August)", "ahm": "Annual heat–moisture index", "cropland": "Cropland share", "pasture": "Pasture share", "host_wheat": "Wheat area", "host_cereals": "Cereal area", "host_forage_grass": "Forage grass area", "host_brassica": "Canola, mustard and other brassica area", "host_pulse_forage": "Pulse and forage legume area", "host_lygus": "Brassica, pulse and forage legume area", "host_cer_bras": "Cereal and brassica area"},
  recRow: "Occurrence records (North America)",
  r9Row: "Prairie checks (PROTOCOL R9)",
  r9A: "A. Prairie records captured: {ok} ({c}% of {n}).",
  r9B: "B. Each Prairie province where the insect is documented at least 25% suitable: {ok}.",
  r9C: "C. Agreement with the published map: {ok} (κ {k}).",
  r9D: "D. {src} sites with catches in suitable cells: {ok} ({d}% of {n}).", r9Dsrc: {"Midgebusters 2026": "Midgebusters 2026 trap", "Alberta IPMN 2026": "Alberta Insect Pest Monitoring Network 2026 trap"},
  r9Anone: "A. Prairie records captured: not applicable (no records in the Prairie farm zone).", r9ok: "pass",
  r9fail: "fail",
  r9na: "not applicable",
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
  spBen: "Spread and crop-impact simulation applies to pests. For beneficial insects, the Map tab shows their biocontrol potential: where they are documented and recorded, and the pests they eat can establish.",
  spAfter: "After {y} years", spReached: "Area reached", spCrop: "Host crop reached", spShare: "of host-crop area on the map",
  spChartTitle: "Host-crop area reached by year", spChartY: "Thousand hectares", spChartX: "Years after introduction",
  spTable: "Show as a table", spThYear: "Year", spThArea: "Area reached (km²)", spThCrop: "Host crop reached (thousand ha)", spThPct: "% of host crop on map",
  spLegend: "Year of arrival", spAssump: "Assumptions: constant spread rate; movement only through cells where establishment is possible, with jumps across gaps of up to ≈ 40 km; host crops fixed at 2023–2025 areas; no control measures; Canada only (U.S. spread not modelled). Results are scenarios for planning, not forecasts.",
  ha: "ha", acres: "acres", thHa: "thousand ha", mHa: "million ha", mAc: "million acres",
  // compare
  cmpTitle: "Climate alone vs. the mapped layer in the Prairie farm zone",
  cmpLede: "Share of the Prairie agricultural zone (Alberta, Saskatchewan and Manitoba cells with ≥ 10% cropland) rated suitable by the climate model alone and at establishment risk once host crops, degree-days and, for beneficials, aphid prey are required. Current climate. Click a row to open that insect on the map.",
  cmpClim: "Climate only", cmpRisk: "Establishment risk (pests) or biocontrol potential (beneficials)", cmpAxis: "% of Prairie agricultural zone",
  cmpNote: "Most of the Prairie farm zone grows the host crops, so the difference there is small; the host-crop requirement mainly removes non-farm land such as coastal British Columbia and the boreal forest (see the map).",
  showTable: "Show as a table",
  thInsect: "Insect", thGroup: "Group", thClim: "Climate only (%)", thRisk: "Risk or potential (%)", thRiskF: "Risk or potential, 2050s (%)", thHost: "Host crop at risk or cropland within reach (thousand ha)", thConf: "Climate-model confidence",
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
  why: {lowConf: "low-confidence climate model", prFail: "fewer than 75% of Prairie farm-zone records predicted suitable", fewNA: "fewer than 30 North American records", novel: "≥ 5% of the farm zone has novel 2050s climate", ddDone: "degree-day threshold taken from the literature", ddTodo: "no degree-day parameters yet", hostDraft: "draft host-crop layer added in v2", pubRate: "published spread rate available", noRate: "no published spread rate", migr: "migrant – point spread not applicable", benef: "beneficial – spread not modelled", none: "no evidence yet", v6preds: "predictors screened in v6 (evidence-based candidate list, correlation and VIF screen, Prairie extrapolation guard)", pubPreds: "the published model's own predictors (not refitted in v6)", pubMap: "published map shown because the v6 model disagreed with it", r6fail: "no model reached the selection threshold (fallback ensemble)", r9A: "Prairie record check failed (fewer than 75% captured)", r9B: "a Prairie province where the insect is documented is less than 25% suitable", r9C: "disagrees with the published map", midgeOk: "independent 2026 trap sites (Midgebusters or Alberta monitoring network): at least 75% in suitable cells", midgeFail: "independent 2026 trap sites (Midgebusters or Alberta monitoring network): fewer than 75% in suitable cells", benDoc: "map is documented presence × records within 50 km × its prey pests; the climate model is not used", benWeak: "few provincial records", r9ok: "passes the Prairie checks"},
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
  footer: "IRIS prototype v6 · Agriculture and Agri-Food Canada and University of British Columbia · Funded by the Saskatchewan Agriculture Development Fund and co-funders. Basemap: Esri, HERE, Garmin, © OpenStreetMap contributors. Climate: WorldClim 2.1 (CMIP6). Crops: AAFC Spatial Density of Major Crops; Statistics Canada Table 32-10-0359-01. Boundaries: Statistics Canada 2021 census subdivisions. Occurrences: GBIF and partner surveys.",
  benL: {
    layRisk: "Biocontrol potential",
    legRisk: "Biocontrol potential",
    popRisk: "Biocontrol potential",
    riskCls: ["", "Few of its prey pests at risk", "Some of its prey pests at risk", "Most of its prey pests at risk"],
    exclCls: ["Recorded, not established in this province", "Prey at risk, but no record within 50 km", "None of its prey pests at risk"],
    legCanada: "Shown in Alberta, Saskatchewan and Manitoba, where provincial status was compiled.",
    popOut: "Outside Alberta, Saskatchewan and Manitoba: status not compiled.",
    kRisk: "of the Prairie farm zone with biocontrol potential (recorded within 50 km) now",
    kRiskF: "of the Prairie farm zone with biocontrol potential (recorded within 50 km) in the 2050s",
    kClim: "climate model (not used): {p}%",
    kHost: "of cropland within reach now",
    kHostF: "of cropland within reach in the 2050s",
    conf: {"Moderate": "Moderate confidence (documented presence, records, prey)", "Low": "Low confidence (documented presence, records, prey)"},
    hWhat: "How the map is built",
    what: "Documented {inprov}; {n} GBIF records since 1970 (Alberta {ab}, Saskatchewan {sk}, Manitoba {mb}). Full colour: within {km} km of a record, with at least one of its prey pests at risk: {b} km² in the three provinces, {p}% of the Prairie farm zone. Blue: prey at risk but no record within {km} km ({q}% of the farm zone); the insect may be there, but it has not been recorded nearby.",
    whatR: " In Alberta it is recorded but not documented as established, so Alberta is shown in grey.",
    preyTxt: "{list}: the pests the AAFC field guide (2018) names as its prey. The class is the share of these {n} at establishment risk in the cell",
    hValid: "Climate model (not used for the map)",
    pctZoneProv: "Farm zone with potential (map, now)",
    fmAtRisk: "Potential in {p}% of the area",
    fmHM: "some or most of its prey pests at risk in {q}%",
    rsn: ["", "", "", "", "Recorded, not established", "Prey at risk; no record within 50 km", "None of its prey pests at risk", "Outside the Prairie provinces"],
    pcWhy: {"weak": "few records {inprov} (not in a provincial checklist; fewer than 10 museum specimens)", "ok": "documented in every Prairie province by a published checklist or at least 10 museum specimens. The prey part carries each pest map's own confidence: only bird cherry-oat aphid is Moderate on the Prairies, the other prey maps are Low. In the 2050s the bird cherry-oat aphid's risk area shrinks from 86.1% to 21.5% of the farm zone, so read the 2050s map as Low"},
    general: "Biocontrol potential shows where this natural enemy is documented and recorded, and where the pests it is known to eat can establish. It does not say how many are present: that depends on prey numbers, field margins and insecticide use. Scout before counting on them, and use economic thresholds that account for natural enemies."
  },
  caveat: {
    SFB: "The 2050s map falls to 9% of the Prairie farm zone (44% now). Most records (72%) are from Europe, so the response to a warmer Prairie climate is uncertain; treat the 2050s map with caution.",
    ALH: "Migrant. No model reached the held-out skill threshold (TSS 0.4), so the map is a low-skill fallback ensemble, and Saskatchewan is only 21% suitable although the leafhopper arrives there most years. Low confidence.",
    LYG: "Covers the genus Lygus. Only 17% of the Prairie farm zone is rated suitable (Alberta 10%, Saskatchewan 7%, Manitoba 69%), and 57% of 222 Prairie records fall in suitable cells, although Lygus bugs occur in canola fields across the Prairies. Low confidence.",
    BCOA: "The 2050s map falls to 22% of the Prairie farm zone (86% now); treat the 2050s map with caution.",
    PEA: "Map: the published model of Hartl et al. (2024). The v6 model rated 87% of the Prairie farm zone suitable and did not agree with it (κ 0.10), so the published map is shown (PROTOCOL R10). It places 74% of 58 Prairie records in suitable cells, just under the 75% check, so confidence is Low. Its 2050s map comes from one climate model (CanESM5); the cutoff of the current map (0.55) is used for both periods.",
    CLB: "Manitoba is only 20% suitable although the beetle is reported there. Low confidence.",
    OWBM: "Only 2 records lie in the Prairie farm zone. The map places 65% of the 93 Midgebusters 2026 trap sites that caught midge in suitable cells (the check needs 75%), so confidence is Low. The 2050s map falls to 16% of the farm zone; most records (91%) are from Europe, so treat it with caution.",
    CGA: "Not reported in Canada (watch list). Map: the published model of Adhikari et al. (2025). The v6 model did not agree with it (κ 0.18), so the published map is shown (PROTOCOL R10). Its 2050s layer is the published SSP2-4.5 projection for 2041–2070.",
    C7: "Map: biocontrol potential, not a climate model. Full colour where this insect is documented on the Prairies, has been recorded within 50 km (6,839 GBIF records since 1970), and pests it is known to eat (English grain aphid, bird cherry-oat aphid, pea aphid, cereal leaf beetle) can establish; darker means a larger share of those pests. Blue: prey at risk, but no record nearby. 91.5% of the Prairie farm zone now and 86.3% in the 2050s (only the prey maps change; documented presence and records are held at today’s). The climate model is not used: it rated 5.7% of the farm zone suitable and placed 11% of the 88 Prairie farm-zone records in suitable cells, because its records do not cover Prairie winters (see Climate model below).",
    ADB: "Map: biocontrol potential, not a climate model. Full colour where this insect is documented on the Prairies, has been recorded within 50 km (1,833 GBIF records since 1970), and pests it is known to eat (English grain aphid, bird cherry-oat aphid, pea aphid, cereal leaf beetle) can establish; darker means a larger share of those pests. Blue: prey at risk, but no record nearby. 63.9% of the Prairie farm zone now and 59.9% in the 2050s (only the prey maps change; documented presence and records are held at today’s). The climate model is not used: it rated 42% of the farm zone suitable and placed 48% of the 118 Prairie farm-zone records in suitable cells, because its records do not cover Prairie winters (see Climate model below).",
    HAX: "Map: biocontrol potential, not a climate model. Full colour where this insect is documented on the Prairies (Saskatchewan and Manitoba; in Alberta it is recorded but not established, shown in grey), has been recorded within 50 km (1,922 GBIF records since 1970), and pests it is known to eat (English grain aphid, bird cherry-oat aphid, pea aphid, cereal leaf beetle) can establish; darker means a larger share of those pests. Blue: prey at risk, but no record nearby. 22.5% of the Prairie farm zone now and 21.7% in the 2050s (only the prey maps change; documented presence and records are held at today’s). The climate model is not used: it rated 0.0% of the farm zone suitable and placed 0% of the 27 Prairie farm-zone records in suitable cells, because its records do not cover Prairie winters (see Climate model below).",
    HCO: "Map: biocontrol potential, not a climate model. Full colour where this insect is documented on the Prairies, has been recorded within 50 km (578 GBIF records since 1970), and pests it is known to eat (English grain aphid, bird cherry-oat aphid, pea aphid, cereal leaf beetle) can establish; darker means a larger share of those pests. Blue: prey at risk, but no record nearby. 59.0% of the Prairie farm zone now and 56.9% in the 2050s (only the prey maps change; documented presence and records are held at today’s). The climate model is not used: it rated 10% of the farm zone suitable and placed 23% of the 56 Prairie farm-zone records in suitable cells, because its records do not cover Prairie winters (see Climate model below).",
    H13: "Map: biocontrol potential, not a climate model. Full colour where this insect is documented on the Prairies, has been recorded within 50 km (1,164 GBIF records since 1970), and pests it is known to eat (English grain aphid, bird cherry-oat aphid, pea aphid, cereal leaf beetle) can establish; darker means a larger share of those pests. Blue: prey at risk, but no record nearby. 73.4% of the Prairie farm zone now and 69.5% in the 2050s (only the prey maps change; documented presence and records are held at today’s). The climate model is not used: it rated 35% of the farm zone suitable and placed 63% of the 179 Prairie farm-zone records in suitable cells, because its records do not cover Prairie winters (see Climate model below).",
    SYR: "Map: biocontrol potential, not a climate model. Full colour where this insect is documented on the Prairies, has been recorded within 50 km (24,241 GBIF records since 1970), and pests it is known to eat (English grain aphid, bird cherry-oat aphid, pea aphid) can establish; darker means a larger share of those pests. Blue: prey at risk, but no record nearby. 91.8% of the Prairie farm zone now and 73.3% in the 2050s (only the prey maps change; documented presence and records are held at today’s). The climate model is not used: it rated 0.0% of the farm zone suitable and placed 0% of the 103 Prairie farm-zone records in suitable cells, and no single model reached the held-out skill threshold (see Climate model below).",
    CHR: "Map: biocontrol potential, not a climate model. Full colour where this insect is documented on the Prairies, has been recorded within 50 km (1,322 GBIF records since 1970), and pests it is known to eat (English grain aphid, bird cherry-oat aphid, pea aphid, aster leafhopper) can establish; darker means a larger share of those pests. Blue: prey at risk, but no record nearby. 68.1% of the Prairie farm zone now and 57.3% in the 2050s (only the prey maps change; documented presence and records are held at today’s). The climate model is not used: it rated 0.0% of the farm zone suitable and placed 0% of the 117 Prairie farm-zone records in suitable cells, because its records do not cover Prairie winters (see Climate model below).",
    NAB: "Map: biocontrol potential, not a climate model. Full colour where this insect is documented on the Prairies, has been recorded within 50 km (759 GBIF records since 1970), and pests it is known to eat (English grain aphid, bird cherry-oat aphid, pea aphid, lygus bugs, aster leafhopper) can establish; darker means a larger share of those pests. Blue: prey at risk, but no record nearby. 48.1% of the Prairie farm zone now and 40.4% in the 2050s (only the prey maps change; documented presence and records are held at today’s). The climate model is not used: it rated 43% of the farm zone suitable and placed 82% of the 81 Prairie farm-zone records in suitable cells, and no single model reached the held-out skill threshold (see Climate model below).",
    ORI: "Map: biocontrol potential, not a climate model. Full colour where this insect is documented on the Prairies, has been recorded within 50 km (28 GBIF records since 1970), and pests it is known to eat (English grain aphid, bird cherry-oat aphid, pea aphid) can establish; darker means a larger share of those pests. Blue: prey at risk, but no record nearby. 10.5% of the Prairie farm zone now and 8.6% in the 2050s (only the prey maps change; documented presence and records are held at today’s). The climate model is not used: it rated 17% of the farm zone suitable and placed 33% of the 9 Prairie farm-zone records in suitable cells, because its records do not cover Prairie winters (see Climate model below). Confidence is Low: few records in Alberta and Manitoba (not in a provincial checklist; fewer than 10 museum specimens)."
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
  pcWhy: {few: "only {n} occurrence records in the Prairie farm zone", none: "no occurrence records in the Prairie farm zone", prFail: "only {p} of the {n} Prairie farm-zone records fall in the predicted area (the check needs 75%)", missed: "documented {inprov}, but only {p} of that province’s farm zone is mapped at risk", capped: "fewer than {n} records in the Prairie farm zone, so no higher than moderate", ok: "same as the climate model’s own confidence; no Prairie warning signs"},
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
  prTitle: "IRIS insect risk summary", prMade: "Made on {d} with IRIS v6 (prototype, preliminary results; not an official Government of Canada product).",
  prCrops: "Crops: {c}", prAll: "all mapped crops",
  prTh: {insect: "Insect", now: "Now", fut: "2050s", status: "Status {inprov}", statusX: "Status", conf: "Prairie confidence"},
  prMuniKey: "Now and 2050s: share of the municipality’s area at risk (in brackets: moderate or high risk).",
  prPoss: "Possible †", prPossKey: "† The map shows no risk here, but this insect is documented {inprov}; the model under-predicts its range. Treat it as possible wherever its host crop is grown.",
  knownS: {P: "Documented", S: "Migrant, most years", R: "Recorded, not established", N: "Not reported in Canada", X: "Not yet compiled"},
  prMore: "Fact sheets, thresholds and sources for each insect: “My farm” tab, “Details, sources and links”.",
  prCaveat: "Establishment risk means the climate model rates the area suitable, the host crop is grown there and, where known, there are enough degree-days. It is not a forecast of outbreaks or damage. Use with field scouting and provincial economic thresholds.",
  thPrConf: "Prairie confidence", cmpStar: "low confidence for the Prairies",
  csdType: {RM: "Rural municipality", MU: "Municipality", MD: "Municipal district or county", SA: "Special area", SM: "Specialized municipality", ID: "Improvement district", LGD: "Local government district", NO: "Unorganized", RGM: "Regional municipality", CY: "City", T: "Town", VL: "Village", SV: "Summer village", RV: "Resort village", NV: "Northern village", NH: "Northern hamlet", IRI: "Indian reserve", "S-É": "Indian settlement"},
  about: `<h1>About IRIS v6</h1>
<p class="lede">IRIS v6 combines climate models with crop and biological knowledge so that maps show where each insect could establish on farmland, how it could spread from a single introduction point, and how much crop area it could reach. In v6 all 22 climate models were rebuilt to one written protocol. All results are preliminary and will be evaluated species by species during 2027. The Surveys tab is unchanged from v5.</p>
<h2>What v6 changes</h2>
<p>Earlier versions used climate models built at different times with different methods. v6 refits all 22 to one protocol (rules R1–R12), following the methods of Adhikari et al. (2025, cereal grass aphid) and Hartl et al. (2024, pea aphid):</p>
<ul>
<li><b>Records.</b> GBIF and partner records, one per 5′ cell; for pea aphid, the records of Hartl et al. (2024); for cereal grass aphid, the survey records of Adhikari et al. (2025). Midgebusters trap sites are used only to test the wheat midge map, never to fit it.</li>
<li><b>Meaningful predictors.</b> For each insect, a short list of candidate predictors was fixed from its biology before fitting: WorldClim 2.1 climate (5′), winter minimum temperature under snow, degree-days above 5 °C, May–August rain and, for pests, the area of their host crops (CROPGRIDS, Tang et al. 2024) and cropland. Beneficial insects use climate only: their records come mostly from gardens, parks and natural areas, so a cropland predictor taught their models where people record them rather than where they live. Their climate models are kept for reference but are not used for their maps (see Beneficial insects below). No human-influence index is used. Correlated predictors (|r| ≥ 0.7, or VIF ≥ 10) were removed in order of priority. A predictor was also dropped when more than half of the Prairie farm zone lies outside the range found at the records, because the model cannot learn the insect’s limit there.</li>
<li><b>Background.</b> Pseudo-absences within 500 km of the records, drawn in proportion to how intensively insects are recorded in GBIF, to correct for uneven sampling. Cereal grass aphid: 100 km and random, as in the paper.</li>
<li><b>Five algorithms</b> in biomod2: GLM, GAM, MaxNet, boosted regression trees and random forest, each tested by 5-fold spatial-block cross-validation.</li>
<li><b>Ensemble.</b> Models with a held-out TSS of 0.4 or more are combined, weighted by TSS; the TSS-optimal cutoff separates suitable from unsuitable. If no model reaches 0.4, the best quarter is used and the insect is rated Low. The papers’ rule (calibration TSS ≥ 0.7) was also run for every insect; it passed the Prairie checks for fewer insects (8 against 10) and mostly kept random forests only.</li>
<li><b>Prairie checks.</b> A: at least 75% of the Prairie farm-zone records fall in suitable cells. B: at least 25% of the farm zone is suitable in each province where the insect is documented (beneficial insects: status compiled from published checklists and museum specimens, see below). C: agreement with a published map (κ ≥ 0.4 and within 15 points). D: at least 75% of independent 2026 trap sites with catches fall in suitable cells: Midgebusters traps for wheat midge, and the Alberta Insect Pest Monitoring Network’s bertha armyworm traps (287 sites; 99% in suitable cells). Smaller Alberta surveys are reported but not counted (under 30 sites): diamondback moth 25 sites (36%), cabbage seedpod weevil 12 (58%). These data come from the network’s public live maps; trap locations are not published here.</li>
<li><b>Published maps.</b> Where a published Canadian map exists and the v6 model disagrees with it, the tool shows the published map: pea aphid (Hartl et al. 2024) and cereal grass aphid (Adhikari et al. 2025).</li>
<li><b>Confidence.</b> High: every check passed, including agreement with a published map, and ensemble TSS of 0.8 or more. Moderate: model skill and checks A, B and D passed. Low: anything else.</li>
<li><b>Independent verification.</b> Separate code recomputed the published numbers from the final maps.</li>
</ul>
<h2>v6 results</h2>
<p>Share of the Prairie farm zone rated climatically suitable, now and in the 2050s, and confidence. Each insect card gives the details. 8 of the 13 pests are rated Moderate and none High. All 9 beneficial climate models are rated Low: each fails at least one of the two Prairie checks (A or B), and for 7 of the 9, winter layers had to be dropped because much of the farm zone lies outside the winter conditions found in their records. They are therefore not used for the beneficial maps, which show biocontrol potential instead (next section); the table gives the climate models for reference.</p>
<div class="tablev"><table>
<thead><tr><th>Insect</th><th>Map</th><th>Suitable now (%)</th><th>2050s (%)</th><th>Confidence</th></tr></thead>
<tbody>
<tr><td>Crucifer flea beetle</td><td>v6 model</td><td class="n">44.8</td><td class="n">28.5</td><td>Moderate</td></tr>
<tr><td>Striped flea beetle</td><td>v6 model</td><td class="n">44.3</td><td class="n">8.6</td><td>Moderate</td></tr>
<tr><td>Aster leafhopper</td><td>v6 model</td><td class="n">27.0</td><td class="n">19.4</td><td>Low</td></tr>
<tr><td>Lygus bugs</td><td>v6 model</td><td class="n">17.1</td><td class="n">9.4</td><td>Low</td></tr>
<tr><td>English grain aphid</td><td>v6 model</td><td class="n">78.9</td><td class="n">64.0</td><td>Moderate</td></tr>
<tr><td>Bird cherry-oat aphid</td><td>v6 model</td><td class="n">86.3</td><td class="n">21.7</td><td>Moderate</td></tr>
<tr><td>Pea aphid</td><td>published</td><td class="n">51.0</td><td class="n">22.9</td><td>Low</td></tr>
<tr><td>Cereal leaf beetle</td><td>v6 model</td><td class="n">66.5</td><td class="n">76.4</td><td>Low</td></tr>
<tr><td>Orange wheat blossom midge</td><td>v6 model</td><td class="n">79.6</td><td class="n">15.9</td><td>Low</td></tr>
<tr><td>Cereal grass aphid</td><td>published</td><td class="n">30.8</td><td class="n">45.4</td><td>Moderate</td></tr>
<tr><td>Bertha armyworm</td><td>v6 model</td><td class="n">90.1</td><td class="n">71.5</td><td>Moderate</td></tr>
<tr><td>Diamondback moth</td><td>v6 model</td><td class="n">44.4</td><td class="n">45.7</td><td>Moderate</td></tr>
<tr><td>Cabbage seedpod weevil</td><td>v6 model</td><td class="n">50.0</td><td class="n">45.3</td><td>Moderate</td></tr>
<tr><td>Seven-spotted lady beetle</td><td>climate model, not used</td><td class="n">5.7</td><td class="n">13.7</td><td>Low</td></tr>
<tr><td>Two-spotted lady beetle</td><td>climate model, not used</td><td class="n">41.5</td><td class="n">48.1</td><td>Low</td></tr>
<tr><td>Multicoloured Asian lady beetle</td><td>climate model, not used</td><td class="n">0.0</td><td class="n">0.0</td><td>Low</td></tr>
<tr><td>Convergent lady beetle</td><td>climate model, not used</td><td class="n">10.3</td><td class="n">77.2</td><td>Low</td></tr>
<tr><td>Thirteen-spotted lady beetle</td><td>climate model, not used</td><td class="n">35.1</td><td class="n">1.8</td><td>Low</td></tr>
<tr><td>Hoverflies</td><td>climate model, not used</td><td class="n">0.0</td><td class="n">0.0</td><td>Low</td></tr>
<tr><td>Green lacewings</td><td>climate model, not used</td><td class="n">0.0</td><td class="n">0.0</td><td>Low</td></tr>
<tr><td>Damsel bugs</td><td>climate model, not used</td><td class="n">43.0</td><td class="n">42.1</td><td>Low</td></tr>
<tr><td>Minute pirate bugs</td><td>climate model, not used</td><td class="n">17.2</td><td class="n">11.2</td><td>Low</td></tr>
</tbody></table></div>
<h2>Beneficial insects: biocontrol potential (December 2026)</h2>
<p>Beneficial insects are not given an establishment risk. Their map shows <b>biocontrol potential</b>: where the insect is documented and recorded, and where the pests it is known to eat can establish. Each insect has its own map.</p>
<ul>
<li><b>Documented presence.</b> For each Prairie province, a beneficial is documented when a published checklist lists it there (lady beetles: Bousquet et al. 2013, Checklist of beetles of Canada and Alaska) or GBIF holds at least 10 museum specimens from it. Damsel bugs and minute pirate bugs are also listed for the Prairie Ecozone (Scudder 2014). 8 of the 9 are documented in all three provinces. The multicoloured Asian lady beetle is documented in Saskatchewan and Manitoba; in Alberta it has only recent observations (2020–2026), so it is shown as recorded, not established.</li>
<li><b>Recorded nearby.</b> Full colour only within 50 km of a GBIF record of that insect from 1970 onward (50 km is also the size of the IRIS survey hexagons). Elsewhere in a documented province, cells where its prey can establish are shown in blue: the insect may be there, but no record is nearby. Records come from where people look (towns, research stations, roads), so blue does not mean absent.</li>
<li><b>Prey.</b> The prey are the IRIS pests that the AAFC field guide <i>Field Crop and Forage Pests and their Natural Enemies in Western Canada</i> (Philip et al. 2018) names for each natural enemy. Lady beetles (one group in the guide): English grain, bird cherry-oat and pea aphid, and cereal leaf beetle larvae. Hover flies and minute pirate bugs: the three aphids. Green lacewings: the three aphids and aster leafhopper. Damsel bugs: the three aphids, lygus bugs and aster leafhopper. Generic prey such as caterpillars or insect eggs is not counted, because no pest is named. The class is the share of its prey pests at establishment risk in the cell (few, some, most). Cereal grass aphid is not used: it is not reported in Canada.</li>
<li><b>Result</b> (share of the Prairie farm zone in full colour, now and in the 2050s): seven-spotted lady beetle 91.5% (86.3%); two-spotted lady beetle 63.9% (59.9%); multicoloured Asian lady beetle 22.5% (21.7%); convergent lady beetle 59.0% (56.9%); thirteen-spotted lady beetle 73.4% (69.5%); hoverflies 91.8% (73.3%); green lacewings 68.1% (57.3%); damsel bugs 48.1% (40.4%); minute pirate bugs 10.5% (8.6%).</li>
<li><b>Confidence.</b> Moderate where every Prairie province is documented (8 insects); Low for minute pirate bugs, which have few records in Alberta and Manitoba. The prey part carries each pest map’s own confidence: only bird cherry-oat aphid is Moderate on the Prairies; the other prey maps (English grain aphid, pea aphid, cereal leaf beetle, aster leafhopper, lygus bugs) are Low. In the 2050s the bird cherry-oat aphid’s risk area shrinks from 86.1% to 21.5% of the farm zone, so read the 2050s maps as Low.</li>
<li><b>2050s.</b> Only the prey maps change; documented presence and records are held at today’s.</li>
</ul>
<h2>Surveys (added in v5)</h2>
<p>Unchanged in v6. The <b>Surveys</b> tab (the button at the top right) has:</p>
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
<h2>Why v2</h2>
<p>The v1 maps used climate alone. Climate can suit an insect where its host crop is not grown – for example, the climate model rated the Vancouver area suitable for orange wheat blossom midge although almost no wheat is grown there. v2 requires the host crop (and other biological conditions) to be present as well.</p>
<h2>How establishment risk is built</h2>
<ol>
<li><b>Climate suitability</b> from the v6 climate models (biomod2 ensembles, WorldClim 2.1, 5′; see above), or the published map for pea aphid and cereal grass aphid, classed with the TSS-optimal cutoff into low, moderate and high suitability (three equal steps above the cutoff). The v6 models already include host-crop area, so the host-crop step below mostly removes land outside the crop’s range.</li>
<li><b>Host crops.</b> Each pest is linked to its host crops (e.g. wheat for the midge; canola and mustard for flea beetles, bertha armyworm, diamondback moth and cabbage seedpod weevil; cereals for cereal aphids and cereal leaf beetle; pulses and forage for pea aphid). Crop area per 5′ cell (≈ 9 × 6 km) was estimated by allocating each province’s Statistics Canada seeded area (mean 2023–2025) in proportion to AAFC’s Spatial Density of Major Crops (2009–2025 Annual Crop Inventory, 230 m). A cell hosts the crop if the crop covers at least 1% of it (≈ 50 ha).</li>
<li><b>Degree-days.</b> Where published development data exist, a cell must accumulate enough heat in an average year to complete the key life stage: crucifer flea beetle 456 DD above 11 °C; English grain aphid 136.8 DD above 4 °C (upper cut-off 24.6 °C); pea aphid 150.4 DD above 2.4 °C (cut-off 28 °C); cereal leaf beetle 553 DD above 7 °C; orange wheat blossom midge 874 DD above 5 °C (90% adult emergence); bertha armyworm 790 DD above 7 °C. Degree-days were computed from WorldClim monthly minimum and maximum temperatures with the single-sine method, for current climate and the mean of six CMIP6 models for 2041–2060 (SSP2-4.5). Other species are not yet parameterized.</li>
<li><b>Beneficial insects</b> are not given an establishment risk; their maps show biocontrol potential (see above).</li>
<li><b>Migrants.</b> Diamondback moth and aster leafhopper arrive on winds each year; the tool reports seasonal exposure of host crops rather than spread from a point.</li>
</ol>
<h2>Spread and crop impact</h2>
<p>The simulator starts the pest at a point you choose and lets it spread at a constant rate (km per year) through 10′ cells (≈ 18 × 11 km) where it can establish, with jumps of up to ≈ 40 km across unsuitable gaps. Each cell’s arrival year is its travel distance divided by the rate. The host-crop area reached is summed by year. Only cabbage seedpod weevil has a published spread rate (≈ 55 km/yr in Alberta); for the other pests the default rate is a placeholder to be set during the 2027 evaluation. Spread into the United States is not modelled.</p>
<h2>My farm</h2>
<p>The <b>My farm</b> tab summarizes all 22 insects for one place: a rural municipality (or municipal district or county), a town, your current location or a point clicked on the map. For a municipality it reports the share of its area at establishment risk (for beneficial insects, with biocontrol potential) on the 5′ maps; for a point or town, the class of the 10′ map cell. You can limit the list to the crops you grow. Nothing you enter leaves your browser.</p>
<ul>
<li><b>Documented in your province.</b> For each pest the tool shows whether provincial agriculture departments, the Canola Council of Canada, AAFC or published surveys document it in Alberta, Saskatchewan and Manitoba (sources checked in December 2026 and listed with each insect). Where an insect is documented in a province but the map shows no risk, the tool says so and treats the insect as possible there: the climate model under-predicts its Prairie range.</li>
<li><b>Prairie confidence.</b> Low if the climate model had fewer than 10 occurrence records in the Prairie farm zone, if fewer than 75% of the Prairie farm-zone records fall in its predicted area (check A), or if the insect is documented in (or arrives most years in) a Prairie province where less than 25% of that province’s farm zone is mapped at risk. Otherwise it equals the climate-model confidence, but no higher than moderate with fewer than 30 records in the Prairie farm zone. For beneficial insects it is the confidence of the biocontrol-potential map (see above).</li>
<li><b>Wheat midge scouting dates</b> use degree-days above 5 °C counted from 1 January, with 10, 50 and 90% adult emergence at 693, 784 and 874 degree-days (Elliott et al. 2009; Manitoba Agriculture). They are computed from 1970–2000 average monthly temperatures with the same single-sine method as the risk maps, assuming a constant daily rate within each month.</li>
<li><b>Municipal boundaries:</b> Statistics Canada 2021 census subdivisions (generalized copy hosted by AAFC).</li>
<li>The per-insect <b>Report a sighting</b> link to the IRIS Survey123 app stays switched off until a privacy review of the Survey123 results. Since v5, the <b>Report a pest</b> button in My farm opens the IRIS field survey on this site instead.</li>
</ul>
<h2>Limitations</h2>
<ul>
<li>All maps are preliminary; parameters will be reviewed with entomologists species by species in 2027.</li>
<li>Within the Prairie farm zone, host crops are widespread, so the host-crop requirement changes Prairie maps much less than it changes non-farm areas.</li>
<li>The models still rest mostly on GBIF records, which are opportunistic: they come from where people look. Independent survey data (check D) exist only for wheat midge (Midgebusters) and bertha armyworm (Alberta monitoring network, 2026); Saskatchewan and Manitoba publish their monitoring results as maps, not data.</li>
<li>Beneficial maps show where natural enemies are documented and recorded and the pests the AAFC field guide names as their prey can establish, not how many there are. Other prey (e.g. other aphids, mites, small caterpillars) is not included, and blue areas mean no record nearby, not absence: records come from where people look.</li>
<li>Large changes in the 2050s maps reflect how each model extrapolates to a warmer climate (about 400–550 more degree-days above 5 °C in the farm zone across the six climate models) and should be read with caution; novel-climate areas can be shown on the map. Only SSP2-4.5 is mapped.</li>
<li>The winter temperature under snow comes from a snowpack formula with fixed constants (rain–snow split −1 to 3.3 °C, melt 3 mm per degree-day, snow density 0.25, insulation e-folding depth 16.7 cm); these are assumptions for review with entomologists.</li>
<li>Degree-days from monthly averages miss year-to-year and day-to-day variation; cold-winter survival, moisture (e.g. May–June rain for wheat midge emergence), natural enemies and management are not yet included.</li>
<li>The 1% host threshold and placeholder spread rates are adjustable assumptions.</li>
<li>Host-crop data cover Canada only.</li>
</ul>
<h2>Sources</h2>
<div id="refList"></div>`
},
fr: {
  skip: "Passer au contenu",
  ribbon: "Prototype v6 aux fins de discussion. Résultats préliminaires en attente de l’évaluation espèce par espèce en 2027; ne constitue pas un produit officiel du gouvernement du Canada.",
  tagline: "Système de renseignement sur les risques liés aux insectes · Risque d’établissement, propagation, cultures touchées et enquêtes (prototype v6)",
  tabMap: "Carte", tabSpread: "Propagation et cultures touchées", tabCompare: "Tout comparer", tabEval: "Année d’évaluation 2027", tabAbout: "À propos de la v6", tabSurveys: "Enquêtes",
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
  verRow: "Modèle",
  verV6: "Ensemble biomod2 de la v6 (décembre 2026) : {n} modèles parmi GLM, GAM, MaxNet, arbres de régression boostés et forêt aléatoire; règle de sélection : {rule}",
  ruleName: {"calib07": "TSS de calibration ≥ 0,7", "valid04": "TSS sur données mises de côté ≥ 0,4 (validation croisée par blocs spatiaux)"},
  verPub: "Modèle publié : {cite}",
  pubMethodRow: "Méthode publiée",
  pubFutRow: "Carte future",
  pubWhyRow: "Pourquoi la carte publiée est affichée",
  pubWhy: "Le modèle de la v6 ne concordait pas avec la carte publiée (κ {k}; {z} % de la zone agricole des Prairies favorable); la carte publiée est donc affichée (PROTOCOLE R10).",
  ensRow: "Ajustement de l’ensemble (toutes les mentions)",
  ensTxt: "TSS {tss} · ASC {auc} · Boyce {cbi}",
  hoV6Row: "TSS sur données mises de côté, par algorithme (5 blocs spatiaux)",
  algV6: {"GLM": "GLM", "GAM": "GAM", "MAXNET": "MaxNet", "GBM": "arbres boostés", "RF": "forêt aléatoire"},
  r6Row: "Sélection des modèles",
  r6Fail: "Aucun modèle n’a atteint le seuil de sélection; l’ensemble utilise le meilleur quart des modèles selon le TSS sur données mises de côté, et le modèle climatique est jugé de faible confiance.",
  predRow: "Prédicteurs (part de l’importance)",
  varName: {"bio1": "Température moyenne annuelle", "bio2": "Écart diurne moyen de température", "bio3": "Isothermalité", "bio4": "Saisonnalité de la température", "bio5": "Température maximale du mois le plus chaud", "bio6": "Température minimale du mois le plus froid", "bio7": "Écart annuel de température", "bio8": "Température moyenne du trimestre le plus humide", "bio9": "Température moyenne du trimestre le plus sec", "bio10": "Température moyenne du trimestre le plus chaud", "bio11": "Température moyenne du trimestre le plus froid", "bio12": "Précipitations annuelles", "bio13": "Précipitations du mois le plus humide", "bio14": "Précipitations du mois le plus sec", "bio15": "Saisonnalité des précipitations", "bio16": "Précipitations du trimestre le plus humide", "bio17": "Précipitations du trimestre le plus sec", "bio18": "Précipitations du trimestre le plus chaud", "bio19": "Précipitations du trimestre le plus froid", "tsub": "Température minimale hivernale sous la neige", "gdd5": "Degrés-jours de croissance au-dessus de 5 °C", "swe": "Couvert nival maximal (équivalent en eau)", "pgs": "Précipitations de la saison de croissance (mai à août)", "ahm": "Indice annuel chaleur-humidité", "cropland": "Part de terres cultivées", "pasture": "Part de pâturages", "host_wheat": "Superficie en blé", "host_cereals": "Superficie en céréales", "host_forage_grass": "Superficie en graminées fourragères", "host_brassica": "Superficie en canola, moutarde et autres brassicacées", "host_pulse_forage": "Superficie en légumineuses à grain et fourragères", "host_lygus": "Superficie en brassicacées et légumineuses", "host_cer_bras": "Superficie en céréales et brassicacées"},
  recRow: "Enregistrements (Amérique du Nord)",
  r9Row: "Vérifications pour les Prairies (PROTOCOLE R9)",
  r9A: "A. Mentions des Prairies captées : {ok} ({c} % de {n}).",
  r9B: "B. Chaque province des Prairies où l’insecte est signalé favorable à au moins 25 % : {ok}.",
  r9C: "C. Concordance avec la carte publiée : {ok} (κ {k}).",
  r9D: "D. Sites de {src} avec captures dans des cellules favorables : {ok} ({d} % de {n}).", r9Dsrc: {"Midgebusters 2026": "pièges Midgebusters 2026", "Alberta IPMN 2026": "pièges du Réseau albertain de surveillance des insectes ravageurs 2026"},
  r9Anone: "A. Mentions des Prairies captées : sans objet (aucune mention dans la zone agricole des Prairies).", r9ok: "réussi",
  r9fail: "échec",
  r9na: "sans objet",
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
  spBen: "La simulation de propagation et de cultures touchées s’applique aux ravageurs. Pour les insectes utiles, l’onglet Carte montre leur potentiel de lutte biologique : là où leur présence est documentée et signalée, et où les ravageurs dont ils se nourrissent peuvent s’établir.",
  spAfter: "Après {y} ans", spReached: "Superficie atteinte", spCrop: "Culture hôte atteinte", spShare: "de la superficie des cultures hôtes de la carte",
  spChartTitle: "Superficie de cultures hôtes atteinte par année", spChartY: "Milliers d’hectares", spChartX: "Années après l’introduction",
  spTable: "Afficher sous forme de tableau", spThYear: "Année", spThArea: "Superficie atteinte (km²)", spThCrop: "Culture hôte atteinte (milliers d’ha)", spThPct: "% des cultures hôtes de la carte",
  spLegend: "Année d’arrivée", spAssump: "Hypothèses : vitesse de propagation constante; déplacement seulement dans les cellules où l’établissement est possible, avec des sauts au-dessus d’espaces d’au plus ≈ 40 km; cultures hôtes fixées aux superficies de 2023–2025; aucune mesure de lutte; Canada seulement (propagation aux États-Unis non modélisée). Ce sont des scénarios de planification, et non des prévisions.",
  ha: "ha", acres: "acres", thHa: "milliers d’ha", mHa: "millions d’ha", mAc: "millions d’acres",
  cmpTitle: "Climat seul et couche cartographiée dans la zone agricole des Prairies",
  cmpLede: "Part de la zone agricole des Prairies (cellules de l’Alberta, de la Saskatchewan et du Manitoba comptant au moins 10 % de terres cultivées) jugée favorable par le modèle climatique seul et à risque d’établissement lorsque la présence des cultures hôtes, des degrés-jours et, pour les insectes utiles, des pucerons proies est exigée. Climat actuel. Cliquez sur une ligne pour afficher l’insecte sur la carte.",
  cmpClim: "Climat seulement", cmpRisk: "Risque d’établissement (ravageurs) ou potentiel de lutte biologique (insectes utiles)", cmpAxis: "% de la zone agricole des Prairies",
  cmpNote: "La plus grande partie de la zone agricole des Prairies cultive les cultures hôtes; l’écart y est donc faible. L’exigence d’une culture hôte retire surtout des terres non agricoles comme la côte de la Colombie-Britannique et la forêt boréale (voir la carte).",
  showTable: "Afficher sous forme de tableau",
  thInsect: "Insecte", thGroup: "Groupe", thClim: "Climat seulement (%)", thRisk: "Risque ou potentiel (%)", thRiskF: "Risque ou potentiel, 2050 (%)", thHost: "Culture hôte à risque ou terres cultivées à portée (milliers d’ha)", thConf: "Confiance du modèle climatique",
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
  why: {lowConf: "modèle climatique de faible confiance", prFail: "moins de 75 % des enregistrements de la zone agricole des Prairies prédits favorables", fewNA: "moins de 30 enregistrements nord-américains", novel: "≥ 5 % de la zone agricole a un climat nouveau en 2050", ddDone: "seuil de degrés-jours tiré de la littérature", ddTodo: "aucun paramètre de degrés-jours pour l’instant", hostDraft: "couche provisoire de cultures hôtes ajoutée dans la v2", pubRate: "vitesse de propagation publiée disponible", noRate: "aucune vitesse de propagation publiée", migr: "migrateur – propagation à partir d’un point sans objet", benef: "insecte utile – propagation non modélisée", none: "aucune donnée pour l’instant", v6preds: "prédicteurs sélectionnés dans la v6 (liste de candidats fondée sur la littérature, filtre de corrélation et de VIF, garde-fou contre l’extrapolation dans les Prairies)", pubPreds: "prédicteurs propres au modèle publié (non réajusté dans la v6)", pubMap: "carte publiée affichée parce que le modèle de la v6 ne concordait pas avec elle", r6fail: "aucun modèle n’a atteint le seuil de sélection (ensemble de repli)", r9A: "échec de la vérification des mentions des Prairies (moins de 75 % captées)", r9B: "une province des Prairies où l’insecte est signalé est favorable à moins de 25 %", r9C: "ne concorde pas avec la carte publiée", midgeOk: "sites de pièges indépendants 2026 (Midgebusters ou réseau de surveillance de l’Alberta) : au moins 75 % dans des cellules favorables", midgeFail: "sites de pièges indépendants 2026 (Midgebusters ou réseau de surveillance de l’Alberta) : moins de 75 % dans des cellules favorables", benDoc: "carte = présence documentée × mentions à moins de 50 km × ses ravageurs proies; le modèle climatique n’est pas utilisé", benWeak: "peu de mentions provinciales", r9ok: "réussit les vérifications pour les Prairies"},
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
  footer: "Prototype IRIS v6 · Agriculture et Agroalimentaire Canada et Université de la Colombie-Britannique · Financé par le Fonds de développement agricole de la Saskatchewan et des cofinanceurs. Fond de carte : Esri, HERE, Garmin, © contributeurs d’OpenStreetMap. Climat : WorldClim 2.1 (CMIP6). Cultures : Densité spatiale des principales cultures d’AAC; Statistique Canada, tableau 32-10-0359-01. Limites : subdivisions de recensement de 2021 de Statistique Canada. Occurrences : GBIF et relevés de partenaires.",
  benL: {
    layRisk: "Potentiel de lutte biologique",
    legRisk: "Potentiel de lutte biologique",
    popRisk: "Potentiel de lutte biologique",
    riskCls: ["", "Peu de ses ravageurs proies à risque", "Une partie de ses ravageurs proies à risque", "La plupart de ses ravageurs proies à risque"],
    exclCls: ["Signalé, non établi dans cette province", "Proies à risque, mais aucune mention à moins de 50 km", "Aucun de ses ravageurs proies à risque"],
    legCanada: "Affiché en Alberta, en Saskatchewan et au Manitoba, où la situation provinciale a été compilée.",
    popOut: "Hors de l’Alberta, de la Saskatchewan et du Manitoba : situation non compilée.",
    kRisk: "de la zone agricole des Prairies avec potentiel de lutte biologique (mention à moins de 50 km) actuellement",
    kRiskF: "de la zone agricole des Prairies avec potentiel de lutte biologique (mention à moins de 50 km) dans les années 2050",
    kClim: "modèle climatique (non utilisé) : {p} %",
    kHost: "de terres cultivées à sa portée actuellement",
    kHostF: "de terres cultivées à sa portée dans les années 2050",
    conf: {"Moderate": "Confiance modérée (présence documentée, mentions, proies)", "Low": "Confiance faible (présence documentée, mentions, proies)"},
    hWhat: "Construction de la carte",
    what: "Présence documentée {inprov}; {n} mentions GBIF depuis 1970 (Alberta {ab}, Saskatchewan {sk}, Manitoba {mb}). Couleur pleine : à moins de {km} km d’une mention, avec au moins un de ses ravageurs proies à risque : {b} km² dans les trois provinces, {p} % de la zone agricole des Prairies. Bleu : proies à risque, mais aucune mention à moins de {km} km ({q} % de la zone agricole); l’insecte peut s’y trouver, mais n’y a pas été signalé.",
    whatR: " En Alberta, l’espèce est signalée mais son établissement n’est pas documenté; l’Alberta est donc en gris.",
    preyTxt: "{list} : les ravageurs que le guide de terrain d’AAC (2018) indique comme ses proies. La classe est la part de ces {n} ravageurs à risque d’établissement dans la cellule",
    hValid: "Modèle climatique (non utilisé pour la carte)",
    pctZoneProv: "Zone agricole avec potentiel (carte, actuel)",
    fmAtRisk: "Potentiel sur {p} % de la superficie",
    fmHM: "une partie ou la plupart de ses ravageurs proies à risque sur {q} %",
    rsn: ["", "", "", "", "Signalé, non établi", "Proies à risque; aucune mention à moins de 50 km", "Aucun de ses ravageurs proies à risque", "Hors des provinces des Prairies"],
    pcWhy: {"weak": "peu de mentions {inprov} (absent des listes provinciales; moins de 10 spécimens de musée)", "ok": "présence documentée dans chaque province des Prairies par une liste publiée ou au moins 10 spécimens de musée. La partie « proies » porte la confiance de chaque carte de ravageur : seul le puceron du merisier à grappes est de confiance modérée dans les Prairies, les autres cartes de proies sont de confiance faible. Dans les années 2050, la zone à risque du puceron du merisier à grappes passe de 86,1 % à 21,5 % de la zone agricole; la carte des années 2050 est donc à lire comme faible"},
    general: "Le potentiel de lutte biologique montre où cet ennemi naturel est documenté et signalé, et où les ravageurs dont il se nourrit peuvent s’établir. Il n’indique pas son abondance : celle-ci dépend du nombre de proies, des bordures de champ et de l’usage d’insecticides. Faire du dépistage avant de compter sur lui et utiliser des seuils économiques qui tiennent compte des ennemis naturels."
  },
  caveat: {
    SFB: "La carte des années 2050 tombe à 9 % de la zone agricole des Prairies (44 % actuellement). La plupart des mentions (72 %) proviennent d’Europe; la réponse à un climat plus chaud dans les Prairies est donc incertaine. Utiliser la carte des années 2050 avec prudence.",
    ALH: "Migrateur. Aucun modèle n’a atteint le seuil d’habileté sur données mises de côté (TSS 0,4); la carte est donc un ensemble de repli peu habile, et la Saskatchewan n’est favorable qu’à 21 % alors que la cicadelle y arrive la plupart des années. Faible confiance.",
    LYG: "Couvre le genre Lygus. Seulement 17 % de la zone agricole des Prairies est jugée favorable (Alberta 10 %, Saskatchewan 7 %, Manitoba 69 %), et 57 % des 222 mentions des Prairies tombent dans des cellules favorables, alors que les punaises ternes sont présentes dans les champs de canola de toutes les Prairies. Faible confiance.",
    BCOA: "La carte des années 2050 tombe à 22 % de la zone agricole des Prairies (86 % actuellement); utiliser la carte des années 2050 avec prudence.",
    PEA: "Carte : modèle publié de Hartl et al. (2024). Le modèle de la v6 jugeait 87 % de la zone agricole des Prairies favorable et ne concordait pas avec lui (κ 0,10); la carte publiée est donc affichée (PROTOCOLE R10). Elle place 74 % des 58 mentions des Prairies dans des cellules favorables, juste sous le seuil de 75 %; la confiance est donc faible. Sa carte des années 2050 provient d’un seul modèle climatique (CanESM5); le seuil de la carte actuelle (0,55) est utilisé pour les deux périodes.",
    CLB: "Le Manitoba n’est favorable qu’à 20 % alors que le criocère y est signalé. Faible confiance.",
    OWBM: "Seulement 2 mentions se trouvent dans la zone agricole des Prairies. La carte place dans des cellules favorables 65 % des 93 sites de pièges Midgebusters 2026 qui ont capturé des cécidomyies (le seuil est de 75 %); la confiance est donc faible. La carte des années 2050 tombe à 16 % de la zone agricole; la plupart des mentions (91 %) proviennent d’Europe, à utiliser avec prudence.",
    CGA: "Non signalé au Canada (liste de surveillance). Carte : modèle publié d’Adhikari et al. (2025). Le modèle de la v6 ne concordait pas avec lui (κ 0,18); la carte publiée est donc affichée (PROTOCOLE R10). Sa couche des années 2050 est la projection publiée SSP2-4.5 pour 2041–2070.",
    C7: "Carte : potentiel de lutte biologique, et non un modèle climatique. Couleur pleine là où la présence de cet insecte est documentée dans les Prairies, où il a été signalé à moins de 50 km (6 839 mentions GBIF depuis 1970) et où des ravageurs dont il se nourrit (puceron des épis, puceron du merisier à grappes, puceron du pois, criocère des céréales) peuvent s’établir; plus foncé signifie une plus grande part de ces ravageurs. Bleu : proies à risque, mais aucune mention à proximité. 91,5 % de la zone agricole des Prairies actuellement et 86,3 % dans les années 2050 (seules les cartes des proies changent; la présence documentée et les mentions sont maintenues à celles d’aujourd’hui). Le modèle climatique n’est pas utilisé : il jugeait 5,7 % de la zone agricole favorable et plaçait 11 % des 88 mentions de la zone agricole des Prairies dans des cellules favorables, parce que ses mentions ne couvrent pas les hivers des Prairies (voir Modèle climatique ci-dessous).",
    ADB: "Carte : potentiel de lutte biologique, et non un modèle climatique. Couleur pleine là où la présence de cet insecte est documentée dans les Prairies, où il a été signalé à moins de 50 km (1 833 mentions GBIF depuis 1970) et où des ravageurs dont il se nourrit (puceron des épis, puceron du merisier à grappes, puceron du pois, criocère des céréales) peuvent s’établir; plus foncé signifie une plus grande part de ces ravageurs. Bleu : proies à risque, mais aucune mention à proximité. 63,9 % de la zone agricole des Prairies actuellement et 59,9 % dans les années 2050 (seules les cartes des proies changent; la présence documentée et les mentions sont maintenues à celles d’aujourd’hui). Le modèle climatique n’est pas utilisé : il jugeait 42 % de la zone agricole favorable et plaçait 48 % des 118 mentions de la zone agricole des Prairies dans des cellules favorables, parce que ses mentions ne couvrent pas les hivers des Prairies (voir Modèle climatique ci-dessous).",
    HAX: "Carte : potentiel de lutte biologique, et non un modèle climatique. Couleur pleine là où la présence de cet insecte est documentée dans les Prairies (Saskatchewan et Manitoba; en Alberta, il est signalé mais non établi, en gris), où il a été signalé à moins de 50 km (1 922 mentions GBIF depuis 1970) et où des ravageurs dont il se nourrit (puceron des épis, puceron du merisier à grappes, puceron du pois, criocère des céréales) peuvent s’établir; plus foncé signifie une plus grande part de ces ravageurs. Bleu : proies à risque, mais aucune mention à proximité. 22,5 % de la zone agricole des Prairies actuellement et 21,7 % dans les années 2050 (seules les cartes des proies changent; la présence documentée et les mentions sont maintenues à celles d’aujourd’hui). Le modèle climatique n’est pas utilisé : il jugeait 0,0 % de la zone agricole favorable et plaçait 0 % des 27 mentions de la zone agricole des Prairies dans des cellules favorables, parce que ses mentions ne couvrent pas les hivers des Prairies (voir Modèle climatique ci-dessous).",
    HCO: "Carte : potentiel de lutte biologique, et non un modèle climatique. Couleur pleine là où la présence de cet insecte est documentée dans les Prairies, où il a été signalé à moins de 50 km (578 mentions GBIF depuis 1970) et où des ravageurs dont il se nourrit (puceron des épis, puceron du merisier à grappes, puceron du pois, criocère des céréales) peuvent s’établir; plus foncé signifie une plus grande part de ces ravageurs. Bleu : proies à risque, mais aucune mention à proximité. 59,0 % de la zone agricole des Prairies actuellement et 56,9 % dans les années 2050 (seules les cartes des proies changent; la présence documentée et les mentions sont maintenues à celles d’aujourd’hui). Le modèle climatique n’est pas utilisé : il jugeait 10 % de la zone agricole favorable et plaçait 23 % des 56 mentions de la zone agricole des Prairies dans des cellules favorables, parce que ses mentions ne couvrent pas les hivers des Prairies (voir Modèle climatique ci-dessous).",
    H13: "Carte : potentiel de lutte biologique, et non un modèle climatique. Couleur pleine là où la présence de cet insecte est documentée dans les Prairies, où il a été signalé à moins de 50 km (1 164 mentions GBIF depuis 1970) et où des ravageurs dont il se nourrit (puceron des épis, puceron du merisier à grappes, puceron du pois, criocère des céréales) peuvent s’établir; plus foncé signifie une plus grande part de ces ravageurs. Bleu : proies à risque, mais aucune mention à proximité. 73,4 % de la zone agricole des Prairies actuellement et 69,5 % dans les années 2050 (seules les cartes des proies changent; la présence documentée et les mentions sont maintenues à celles d’aujourd’hui). Le modèle climatique n’est pas utilisé : il jugeait 35 % de la zone agricole favorable et plaçait 63 % des 179 mentions de la zone agricole des Prairies dans des cellules favorables, parce que ses mentions ne couvrent pas les hivers des Prairies (voir Modèle climatique ci-dessous).",
    SYR: "Carte : potentiel de lutte biologique, et non un modèle climatique. Couleur pleine là où la présence de cet insecte est documentée dans les Prairies, où il a été signalé à moins de 50 km (24 241 mentions GBIF depuis 1970) et où des ravageurs dont il se nourrit (puceron des épis, puceron du merisier à grappes, puceron du pois) peuvent s’établir; plus foncé signifie une plus grande part de ces ravageurs. Bleu : proies à risque, mais aucune mention à proximité. 91,8 % de la zone agricole des Prairies actuellement et 73,3 % dans les années 2050 (seules les cartes des proies changent; la présence documentée et les mentions sont maintenues à celles d’aujourd’hui). Le modèle climatique n’est pas utilisé : il jugeait 0,0 % de la zone agricole favorable et plaçait 0 % des 103 mentions de la zone agricole des Prairies dans des cellules favorables, et aucun modèle n’a atteint le seuil d’habileté sur données mises de côté (voir Modèle climatique ci-dessous).",
    CHR: "Carte : potentiel de lutte biologique, et non un modèle climatique. Couleur pleine là où la présence de cet insecte est documentée dans les Prairies, où il a été signalé à moins de 50 km (1 322 mentions GBIF depuis 1970) et où des ravageurs dont il se nourrit (puceron des épis, puceron du merisier à grappes, puceron du pois, cicadelle de l’aster) peuvent s’établir; plus foncé signifie une plus grande part de ces ravageurs. Bleu : proies à risque, mais aucune mention à proximité. 68,1 % de la zone agricole des Prairies actuellement et 57,3 % dans les années 2050 (seules les cartes des proies changent; la présence documentée et les mentions sont maintenues à celles d’aujourd’hui). Le modèle climatique n’est pas utilisé : il jugeait 0,0 % de la zone agricole favorable et plaçait 0 % des 117 mentions de la zone agricole des Prairies dans des cellules favorables, parce que ses mentions ne couvrent pas les hivers des Prairies (voir Modèle climatique ci-dessous).",
    NAB: "Carte : potentiel de lutte biologique, et non un modèle climatique. Couleur pleine là où la présence de cet insecte est documentée dans les Prairies, où il a été signalé à moins de 50 km (759 mentions GBIF depuis 1970) et où des ravageurs dont il se nourrit (puceron des épis, puceron du merisier à grappes, puceron du pois, punaises Lygus, cicadelle de l’aster) peuvent s’établir; plus foncé signifie une plus grande part de ces ravageurs. Bleu : proies à risque, mais aucune mention à proximité. 48,1 % de la zone agricole des Prairies actuellement et 40,4 % dans les années 2050 (seules les cartes des proies changent; la présence documentée et les mentions sont maintenues à celles d’aujourd’hui). Le modèle climatique n’est pas utilisé : il jugeait 43 % de la zone agricole favorable et plaçait 82 % des 81 mentions de la zone agricole des Prairies dans des cellules favorables, et aucun modèle n’a atteint le seuil d’habileté sur données mises de côté (voir Modèle climatique ci-dessous).",
    ORI: "Carte : potentiel de lutte biologique, et non un modèle climatique. Couleur pleine là où la présence de cet insecte est documentée dans les Prairies, où il a été signalé à moins de 50 km (28 mentions GBIF depuis 1970) et où des ravageurs dont il se nourrit (puceron des épis, puceron du merisier à grappes, puceron du pois) peuvent s’établir; plus foncé signifie une plus grande part de ces ravageurs. Bleu : proies à risque, mais aucune mention à proximité. 10,5 % de la zone agricole des Prairies actuellement et 8,6 % dans les années 2050 (seules les cartes des proies changent; la présence documentée et les mentions sont maintenues à celles d’aujourd’hui). Le modèle climatique n’est pas utilisé : il jugeait 17 % de la zone agricole favorable et plaçait 33 % des 9 mentions de la zone agricole des Prairies dans des cellules favorables, parce que ses mentions ne couvrent pas les hivers des Prairies (voir Modèle climatique ci-dessous). Confiance faible : peu de mentions en Alberta et au Manitoba (absent des listes provinciales; moins de 10 spécimens de musée)."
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
  pcWhy: {few: "seulement {n} enregistrements dans la zone agricole des Prairies", none: "aucun enregistrement dans la zone agricole des Prairies", prFail: "seulement {p} des {n} enregistrements de la zone agricole des Prairies se trouvent dans la zone prédite (le critère exige 75 %)", missed: "présence documentée {inprov}, mais seulement {p} de la zone agricole de cette province est cartographiée à risque", capped: "moins de {n} enregistrements dans la zone agricole des Prairies, donc au plus modérée", ok: "identique à la confiance propre du modèle climatique; aucun signal d’alerte pour les Prairies"},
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
  prTitle: "Sommaire IRIS du risque lié aux insectes", prMade: "Produit le {d} avec IRIS v6 (prototype, résultats préliminaires; ne constitue pas un produit officiel du gouvernement du Canada).",
  prCrops: "Cultures : {c}", prAll: "toutes les cultures cartographiées",
  prTh: {insect: "Insecte", now: "Actuel", fut: "Années 2050", status: "Situation {inprov}", statusX: "Situation", conf: "Confiance pour les Prairies"},
  prMuniKey: "Actuel et années 2050 : part de la superficie de la municipalité à risque (entre parenthèses : risque modéré ou élevé).",
  prPoss: "Possible †", prPossKey: "† La carte n’indique aucun risque ici, mais la présence de cet insecte est documentée {inprov}; le modèle sous-estime son aire. Considérez-le comme possible partout où sa culture hôte est cultivée.",
  knownS: {P: "Présence documentée", S: "Migrateur, la plupart des années", R: "Signalé, non établi", N: "Non signalé au Canada", X: "Pas encore compilée"},
  prMore: "Fiches, seuils et sources pour chaque insecte : onglet « Ma ferme », « Détails, sources et liens ».",
  prCaveat: "Le risque d’établissement signifie que le modèle climatique juge le secteur favorable, que la culture hôte y est cultivée et, lorsque connu, qu’il y a assez de degrés-jours. Ce n’est pas une prévision d’infestation ou de dommages. À utiliser avec le dépistage au champ et les seuils économiques provinciaux.",
  thPrConf: "Confiance pour les Prairies", cmpStar: "confiance faible pour les Prairies",
  csdType: {RM: "Municipalité rurale", MU: "Municipalité", MD: "District municipal ou comté", SA: "Zone spéciale", SM: "Municipalité spécialisée", ID: "District d’amélioration", LGD: "District d’administration locale", NO: "Non organisé", RGM: "Municipalité régionale", CY: "Cité", T: "Ville", VL: "Village", SV: "Village estival", RV: "Village de villégiature", NV: "Village nordique", NH: "Hameau nordique", IRI: "Réserve indienne", "S-É": "Établissement indien"},
  about: `<h1>À propos d’IRIS v6</h1>
<p class="lede">IRIS v6 combine des modèles climatiques avec des connaissances sur les cultures et la biologie, afin que les cartes montrent où chaque insecte pourrait s’établir sur les terres agricoles, comment il pourrait se propager à partir d’un seul point d’introduction et quelle superficie cultivée il pourrait atteindre. Dans la v6, les 22 modèles climatiques ont été refaits selon un même protocole écrit. Tous les résultats sont préliminaires et seront évalués espèce par espèce en 2027. L’onglet Enquêtes est inchangé par rapport à la v5.</p>
<h2>Ce que change la v6</h2>
<p>Les versions précédentes utilisaient des modèles climatiques construits à différents moments selon différentes méthodes. La v6 réajuste les 22 modèles selon un même protocole (règles R1 à R12), en suivant les méthodes d’Adhikari et al. (2025, puceron des graminées) et de Hartl et al. (2024, puceron du pois) :</p>
<ul>
<li><b>Mentions.</b> Mentions GBIF et de partenaires, une par cellule de 5′; pour le puceron du pois, les mentions de Hartl et al. (2024); pour le puceron des graminées, les mentions d’enquête d’Adhikari et al. (2025). Les sites de pièges Midgebusters servent uniquement à vérifier la carte de la cécidomyie du blé, jamais à l’ajuster.</li>
<li><b>Prédicteurs pertinents.</b> Pour chaque insecte, une courte liste de prédicteurs candidats a été fixée d’après sa biologie avant l’ajustement : climat WorldClim 2.1 (5′), température minimale hivernale sous la neige, degrés-jours au-dessus de 5 °C, pluie de mai à août et, pour les ravageurs, superficie de leurs cultures hôtes (CROPGRIDS, Tang et al. 2024) et terres cultivées. Les insectes utiles n’utilisent que le climat : leurs mentions proviennent surtout de jardins, de parcs et d’espaces naturels, de sorte qu’un prédicteur des terres cultivées apprenait à leurs modèles où les gens les observent plutôt que là où ils vivent. Leurs modèles climatiques sont conservés pour référence, mais ne servent pas à leurs cartes (voir Insectes utiles ci-dessous). Aucun indice d’influence humaine n’est utilisé. Les prédicteurs corrélés (|r| ≥ 0,7 ou VIF ≥ 10) ont été retirés par ordre de priorité. Un prédicteur a aussi été retiré lorsque plus de la moitié de la zone agricole des Prairies se trouve hors de l’étendue observée aux mentions, car le modèle ne peut pas y apprendre la limite de l’insecte.</li>
<li><b>Arrière-plan.</b> Pseudo-absences tirées à moins de 500 km des mentions, en proportion de l’intensité d’observation des insectes dans GBIF, pour corriger l’échantillonnage inégal. Puceron des graminées : 100 km et tirage aléatoire, comme dans l’article.</li>
<li><b>Cinq algorithmes</b> dans biomod2 : GLM, GAM, MaxNet, arbres de régression boostés et forêt aléatoire, chacun évalué par validation croisée en 5 blocs spatiaux.</li>
<li><b>Ensemble.</b> Les modèles dont le TSS sur données mises de côté atteint 0,4 sont combinés, pondérés par le TSS; le seuil qui maximise le TSS sépare le favorable du défavorable. Si aucun modèle n’atteint 0,4, le meilleur quart est utilisé et l’insecte est jugé de faible confiance. La règle des articles (TSS de calibration ≥ 0,7) a aussi été appliquée à chaque insecte; elle a réussi les vérifications pour moins d’insectes (8 contre 10) et ne retenait surtout que des forêts aléatoires.</li>
<li><b>Vérifications pour les Prairies.</b> A : au moins 75 % des mentions de la zone agricole des Prairies tombent dans des cellules favorables. B : au moins 25 % de la zone agricole est favorable dans chaque province où l’insecte est signalé (insectes utiles : situation compilée à partir de listes publiées et de spécimens de musée, voir ci-dessous). C : concordance avec une carte publiée (κ ≥ 0,4 et écart d’au plus 15 points). D : au moins 75 % des sites de pièges indépendants de 2026 avec captures tombent dans des cellules favorables : pièges Midgebusters pour la cécidomyie du blé, et pièges à légionnaire bertha du Réseau albertain de surveillance des insectes ravageurs (287 sites; 99 % dans des cellules favorables). Les relevés albertains plus petits sont indiqués, mais non comptés (moins de 30 sites) : fausse-teigne des crucifères 25 sites (36 %), charançon de la silique 12 (58 %). Ces données proviennent des cartes publiques en direct du réseau; l’emplacement des pièges n’est pas publié ici.</li>
<li><b>Cartes publiées.</b> Lorsqu’une carte canadienne publiée existe et que le modèle de la v6 ne concorde pas avec elle, l’outil affiche la carte publiée : puceron du pois (Hartl et al. 2024) et puceron des graminées (Adhikari et al. 2025).</li>
<li><b>Confiance.</b> Élevée : toutes les vérifications réussies, y compris la concordance avec une carte publiée, et TSS de l’ensemble d’au moins 0,8. Modérée : habileté du modèle et vérifications A, B et D réussies. Faible : tous les autres cas.</li>
<li><b>Vérification indépendante.</b> Un code distinct a recalculé les chiffres publiés à partir des cartes finales.</li>
</ul>
<h2>Résultats de la v6</h2>
<p>Part de la zone agricole des Prairies jugée favorable sur le plan climatique, actuellement et dans les années 2050, et confiance. La fiche de chaque insecte donne les détails. 8 des 13 ravageurs sont jugés de confiance modérée et aucun de confiance élevée. Les 9 modèles climatiques des insectes utiles sont tous jugés de faible confiance : chacun échoue à au moins un des deux tests des Prairies (A ou B) et, pour 7 des 9, des couches hivernales ont dû être retirées parce qu’une grande partie de la zone agricole se situe hors des conditions hivernales de leurs mentions. Ils ne servent donc pas aux cartes des insectes utiles, qui montrent plutôt le potentiel de lutte biologique (section suivante); le tableau donne les modèles climatiques pour référence.</p>
<div class="tablev"><table>
<thead><tr><th>Insecte</th><th>Carte</th><th>Favorable actuellement (%)</th><th>Années 2050 (%)</th><th>Confiance</th></tr></thead>
<tbody>
<tr><td>Altise des crucifères</td><td>modèle v6</td><td class="n">44,8</td><td class="n">28,5</td><td>Modérée</td></tr>
<tr><td>Altise rayée</td><td>modèle v6</td><td class="n">44,3</td><td class="n">8,6</td><td>Modérée</td></tr>
<tr><td>Cicadelle de l’aster</td><td>modèle v6</td><td class="n">27,0</td><td class="n">19,4</td><td>Faible</td></tr>
<tr><td>Punaises Lygus</td><td>modèle v6</td><td class="n">17,1</td><td class="n">9,4</td><td>Faible</td></tr>
<tr><td>Puceron des épis</td><td>modèle v6</td><td class="n">78,9</td><td class="n">64,0</td><td>Modérée</td></tr>
<tr><td>Puceron du merisier à grappes</td><td>modèle v6</td><td class="n">86,3</td><td class="n">21,7</td><td>Modérée</td></tr>
<tr><td>Puceron du pois</td><td>publié</td><td class="n">51,0</td><td class="n">22,9</td><td>Faible</td></tr>
<tr><td>Criocère des céréales</td><td>modèle v6</td><td class="n">66,5</td><td class="n">76,4</td><td>Faible</td></tr>
<tr><td>Cécidomyie du blé</td><td>modèle v6</td><td class="n">79,6</td><td class="n">15,9</td><td>Faible</td></tr>
<tr><td>Puceron des graminées</td><td>publié</td><td class="n">30,8</td><td class="n">45,4</td><td>Modérée</td></tr>
<tr><td>Légionnaire bertha</td><td>modèle v6</td><td class="n">90,1</td><td class="n">71,5</td><td>Modérée</td></tr>
<tr><td>Fausse-teigne des crucifères</td><td>modèle v6</td><td class="n">44,4</td><td class="n">45,7</td><td>Modérée</td></tr>
<tr><td>Charançon de la silique</td><td>modèle v6</td><td class="n">50,0</td><td class="n">45,3</td><td>Modérée</td></tr>
<tr><td>Coccinelle à sept points</td><td>modèle climatique, non utilisé</td><td class="n">5,7</td><td class="n">13,7</td><td>Faible</td></tr>
<tr><td>Coccinelle à deux points</td><td>modèle climatique, non utilisé</td><td class="n">41,5</td><td class="n">48,1</td><td>Faible</td></tr>
<tr><td>Coccinelle asiatique multicolore</td><td>modèle climatique, non utilisé</td><td class="n">0,0</td><td class="n">0,0</td><td>Faible</td></tr>
<tr><td>Coccinelle convergente</td><td>modèle climatique, non utilisé</td><td class="n">10,3</td><td class="n">77,2</td><td>Faible</td></tr>
<tr><td>Coccinelle à treize points</td><td>modèle climatique, non utilisé</td><td class="n">35,1</td><td class="n">1,8</td><td>Faible</td></tr>
<tr><td>Syrphes</td><td>modèle climatique, non utilisé</td><td class="n">0,0</td><td class="n">0,0</td><td>Faible</td></tr>
<tr><td>Chrysopes vertes</td><td>modèle climatique, non utilisé</td><td class="n">0,0</td><td class="n">0,0</td><td>Faible</td></tr>
<tr><td>Nabides</td><td>modèle climatique, non utilisé</td><td class="n">43,0</td><td class="n">42,1</td><td>Faible</td></tr>
<tr><td>Punaises pirates</td><td>modèle climatique, non utilisé</td><td class="n">17,2</td><td class="n">11,2</td><td>Faible</td></tr>
</tbody></table></div>
<h2>Insectes utiles : potentiel de lutte biologique (décembre 2026)</h2>
<p>Aucun risque d’établissement n’est attribué aux insectes utiles. Leur carte montre le <b>potentiel de lutte biologique</b> : là où la présence de l’insecte est documentée et signalée, et où les ravageurs dont il se nourrit peuvent s’établir. Chaque insecte a sa propre carte.</p>
<ul>
<li><b>Présence documentée.</b> Dans chaque province des Prairies, la présence d’un insecte utile est documentée lorsqu’une liste publiée l’y mentionne (coccinelles : Bousquet et coll. 2013, liste des coléoptères du Canada et de l’Alaska) ou que GBIF compte au moins 10 spécimens de musée de cette province. Les nabides et les punaises pirates figurent aussi dans la liste de l’écozone des Prairies (Scudder 2014). Pour 8 des 9 insectes, la présence est documentée dans les trois provinces. La coccinelle asiatique multicolore est documentée en Saskatchewan et au Manitoba; en Alberta, elle n’a que des observations récentes (2020–2026) et est donc indiquée « signalée, non établie ».</li>
<li><b>Mentions à proximité.</b> Couleur pleine seulement à moins de 50 km d’une mention GBIF de cet insecte depuis 1970 (50 km est aussi la taille des hexagones des enquêtes IRIS). Ailleurs dans une province où sa présence est documentée, les cellules où ses proies peuvent s’établir sont en bleu : l’insecte peut s’y trouver, mais aucune mention n’est proche. Les mentions proviennent des endroits où les gens observent (villes, stations de recherche, routes); le bleu ne signifie donc pas l’absence.</li>
<li><b>Proies.</b> Les proies sont les ravageurs IRIS que le guide de terrain d’AAC <i>Field Crop and Forage Pests and their Natural Enemies in Western Canada</i> (Philip et coll. 2018) indique pour chaque ennemi naturel. Coccinelles (un seul groupe dans le guide) : puceron des épis, du merisier à grappes et du pois, et larves du criocère des céréales. Syrphes et punaises pirates : les trois pucerons. Chrysopes : les trois pucerons et la cicadelle de l’aster. Nabides : les trois pucerons, les punaises ternes et la cicadelle de l’aster. Les proies génériques comme les chenilles ou les œufs d’insectes ne sont pas comptées, car aucun ravageur n’est nommé. La classe est la part de ses ravageurs proies à risque d’établissement dans la cellule (peu, une partie, la plupart). Le puceron des graminées n’est pas utilisé : il n’est pas signalé au Canada.</li>
<li><b>Résultat</b> (part de la zone agricole des Prairies en couleur pleine, actuellement et dans les années 2050) : coccinelle à sept points 91,5 % (86,3 %); coccinelle à deux points 63,9 % (59,9 %); coccinelle asiatique multicolore 22,5 % (21,7 %); coccinelle convergente 59,0 % (56,9 %); coccinelle à treize points 73,4 % (69,5 %); syrphes 91,8 % (73,3 %); chrysopes vertes 68,1 % (57,3 %); nabides 48,1 % (40,4 %); punaises pirates 10,5 % (8,6 %).</li>
<li><b>Confiance.</b> Modérée lorsque chaque province des Prairies est documentée (8 insectes); faible pour les punaises pirates, qui ont peu de mentions en Alberta et au Manitoba. La partie « proies » porte la confiance de chaque carte de ravageur : seul le puceron du merisier à grappes est de confiance modérée dans les Prairies; les autres cartes de proies (puceron des épis, puceron du pois, criocère des céréales, cicadelle de l’aster, punaises ternes) sont de confiance faible. Dans les années 2050, la zone à risque du puceron du merisier à grappes passe de 86,1 % à 21,5 % de la zone agricole; les cartes des années 2050 sont donc à lire comme faibles.</li>
<li><b>Années 2050.</b> Seules les cartes des proies changent; la présence documentée et les mentions sont maintenues à celles d’aujourd’hui.</li>
</ul>
<h2>Enquêtes (ajoutées dans la v5)</h2>
<p>Inchangées dans la v6. L’onglet <b>Enquêtes</b> (bouton en haut à droite) comprend :</p>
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
<h2>Pourquoi une v2</h2>
<p>Les cartes de la v1 reposaient sur le climat seulement. Le climat peut convenir à un insecte là où sa culture hôte n’est pas cultivée – par exemple, le modèle climatique jugeait la région de Vancouver favorable à la cécidomyie du blé, même si on n’y cultive presque pas de blé. La v2 exige aussi la présence de la culture hôte (et d’autres conditions biologiques).</p>
<h2>Construction du risque d’établissement</h2>
<ol>
<li><b>Favorabilité climatique</b> selon les modèles climatiques de la v6 (ensembles biomod2, WorldClim 2.1, 5′; voir ci-dessus), ou la carte publiée pour le puceron du pois et le puceron des graminées, classée selon le seuil qui maximise le TSS en favorabilité faible, modérée et élevée (trois paliers égaux au-dessus du seuil). Les modèles de la v6 intègrent déjà la superficie des cultures hôtes; l’étape des cultures hôtes ci-dessous retire donc surtout des terres hors de l’aire de la culture.</li>
<li><b>Cultures hôtes.</b> Chaque ravageur est associé à ses cultures hôtes (p. ex. le blé pour la cécidomyie; le canola et la moutarde pour les altises, la légionnaire bertha, la fausse-teigne des crucifères et le charançon de la silique; les céréales pour les pucerons des céréales et le criocère; les légumineuses et les fourrages pour le puceron du pois). La superficie de chaque culture par cellule de 5′ (≈ 9 × 6 km) a été estimée en répartissant la superficie ensemencée de chaque province selon Statistique Canada (moyenne 2023–2025) en proportion de la Densité spatiale des principales cultures d’AAC (Inventaire annuel des cultures 2009–2025, 230 m). Une cellule héberge la culture si celle-ci couvre au moins 1 % de la cellule (≈ 50 ha).</li>
<li><b>Degrés-jours.</b> Lorsque des données de développement publiées existent, une cellule doit accumuler assez de chaleur au cours d’une année moyenne pour compléter le stade clé : altise des crucifères 456 DJ au-dessus de 11 °C; puceron des épis 136,8 DJ au-dessus de 4 °C (seuil supérieur 24,6 °C); puceron du pois 150,4 DJ au-dessus de 2,4 °C (seuil 28 °C); criocère des céréales 553 DJ au-dessus de 7 °C; cécidomyie du blé 874 DJ au-dessus de 5 °C (émergence de 90 % des adultes); légionnaire bertha 790 DJ au-dessus de 7 °C. Les degrés-jours ont été calculés à partir des températures mensuelles minimales et maximales de WorldClim par la méthode du sinus simple, pour le climat actuel et la moyenne de six modèles CMIP6 pour 2041–2060 (SSP2-4.5). Les autres espèces ne sont pas encore paramétrées.</li>
<li><b>Insectes utiles :</b> aucun risque d’établissement ne leur est attribué; leurs cartes montrent le potentiel de lutte biologique (voir ci-dessus).</li>
<li><b>Migrateurs.</b> La fausse-teigne des crucifères et la cicadelle de l’aster arrivent chaque année avec les vents; l’outil indique l’exposition saisonnière des cultures hôtes plutôt qu’une propagation à partir d’un point.</li>
</ol>
<h2>Propagation et cultures touchées</h2>
<p>Le simulateur place le ravageur au point choisi et le laisse se propager à vitesse constante (km par an) dans les cellules de 10′ (≈ 18 × 11 km) où il peut s’établir, avec des sauts d’au plus ≈ 40 km au-dessus d’espaces défavorables. L’année d’arrivée de chaque cellule correspond à la distance parcourue divisée par la vitesse. La superficie de cultures hôtes atteinte est additionnée par année. Seul le charançon de la silique a une vitesse de propagation publiée (≈ 55 km/an en Alberta); pour les autres ravageurs, la valeur par défaut est provisoire et sera établie lors de l’évaluation 2027. La propagation aux États-Unis n’est pas modélisée.</p>
<h2>Ma ferme</h2>
<p>L’onglet <b>Ma ferme</b> résume les 22 insectes pour un endroit : une municipalité rurale (ou un district municipal ou un comté), une ville, votre position actuelle ou un point cliqué sur la carte. Pour une municipalité, il indique la part de sa superficie à risque d’établissement selon les cartes de 5′ (pour les insectes utiles, avec potentiel de lutte biologique); pour un point ou une ville, la classe de la cellule de 10′. Vous pouvez limiter la liste aux cultures que vous pratiquez. Rien de ce que vous entrez ne quitte votre navigateur.</p>
<ul>
<li><b>Présence documentée dans votre province.</b> Pour chaque ravageur, l’outil indique si les ministères provinciaux de l’Agriculture, le Conseil canadien du canola, AAC ou des relevés publiés en documentent la présence en Alberta, en Saskatchewan et au Manitoba (sources consultées en décembre 2026 et indiquées pour chaque insecte). Lorsque la présence d’un insecte est documentée dans une province mais que la carte n’y montre aucun risque, l’outil le signale et considère l’insecte comme possible : le modèle climatique sous-estime son aire dans les Prairies.</li>
<li><b>Confiance pour les Prairies.</b> Faible si le modèle climatique comptait moins de 10 enregistrements dans la zone agricole des Prairies, si moins de 75 % des enregistrements de la zone agricole des Prairies se trouvent dans la zone prédite (critère A), ou si la présence de l’insecte est documentée (ou s’il arrive la plupart des années) dans une province des Prairies dont moins de 25 % de la zone agricole est cartographiée à risque. Sinon, elle égale la confiance du modèle climatique, sans dépasser « modérée » s’il y a moins de 30 enregistrements dans la zone agricole des Prairies. Pour les insectes utiles, c’est la confiance de la carte du potentiel de lutte biologique (voir ci-dessus).</li>
<li><b>Les dates de dépistage de la cécidomyie du blé</b> reposent sur les degrés-jours au-dessus de 5 °C cumulés depuis le 1er janvier, avec une émergence de 10, 50 et 90 % des adultes à 693, 784 et 874 degrés-jours (Elliott et al. 2009; Agriculture Manitoba). Elles sont calculées à partir des températures mensuelles moyennes de 1970–2000 avec la même méthode du sinus simple que les cartes de risque, en supposant un taux quotidien constant au cours de chaque mois.</li>
<li><b>Limites municipales :</b> subdivisions de recensement de 2021 de Statistique Canada (copie généralisée hébergée par AAC).</li>
<li>Le lien <b>Signaler une observation</b> propre à chaque insecte, vers l’application Survey123 d’IRIS, reste désactivé jusqu’à un examen de la confidentialité des résultats de Survey123. Depuis la v5, le bouton <b>Signaler un ravageur</b> de Ma ferme ouvre plutôt l’enquête de terrain IRIS sur ce site.</li>
</ul>
<h2>Limites</h2>
<ul>
<li>Toutes les cartes sont préliminaires; les paramètres seront revus avec les entomologistes espèce par espèce en 2027.</li>
<li>Dans la zone agricole des Prairies, les cultures hôtes sont répandues; l’exigence d’une culture hôte modifie donc beaucoup moins les cartes des Prairies que celles des zones non agricoles.</li>
<li>Les modèles reposent encore surtout sur des mentions GBIF, qui sont opportunistes : elles proviennent des endroits où les gens observent. Des données de relevés indépendantes (vérification D) n’existent que pour la cécidomyie du blé (Midgebusters) et la légionnaire bertha (réseau de surveillance de l’Alberta, 2026); la Saskatchewan et le Manitoba publient leurs résultats de surveillance sous forme de cartes, et non de données.</li>
<li>Les cartes des insectes utiles montrent où les ennemis naturels sont documentés et signalés, et où les ravageurs que le guide de terrain d’AAC indique comme leurs proies peuvent s’établir, et non leur abondance. Les autres proies (p. ex. autres pucerons, acariens, petites chenilles) ne sont pas incluses, et les zones en bleu signifient l’absence de mention à proximité, non l’absence de l’insecte : les mentions proviennent des endroits où les gens observent.</li>
<li>Les grands changements des cartes des années 2050 reflètent la façon dont chaque modèle extrapole vers un climat plus chaud (environ 400 à 550 degrés-jours de plus au-dessus de 5 °C dans la zone agricole selon les six modèles climatiques) et doivent être interprétés avec prudence; les zones de climat nouveau peuvent être affichées sur la carte. Seul le scénario SSP2-4.5 est cartographié.</li>
<li>La température hivernale sous la neige provient d’une formule de couvert nival à constantes fixes (partage pluie-neige de −1 à 3,3 °C, fonte de 3 mm par degré-jour, densité de la neige 0,25, profondeur d’atténuation de l’isolation 16,7 cm); ce sont des hypothèses à revoir avec des entomologistes.</li>
<li>Les degrés-jours calculés à partir de moyennes mensuelles ne tiennent pas compte de la variation d’une année ou d’un jour à l’autre; la survie hivernale, l’humidité (p. ex. la pluie de mai et juin pour l’émergence de la cécidomyie), les ennemis naturels et les pratiques de gestion ne sont pas encore inclus.</li>
<li>Le seuil de 1 % pour la présence de l’hôte et les vitesses de propagation provisoires sont des hypothèses modifiables.</li>
<li>Les données sur les cultures hôtes couvrent le Canada seulement.</li>
</ul>
<h2>Sources</h2>
<div id="refList"></div>`
}};
