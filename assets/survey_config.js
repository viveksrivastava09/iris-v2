/* IRIS v6 (unchanged from v5) survey settings.
 * endpoint: the Google Apps Script web-app URL (ends in /exec) that stores submissions. See SDM_v5/backend/SETUP.md.
 * While an endpoint is empty, that survey's form can be previewed but not sent, and live results are not shown.
 * Connected 2026-12-07 to the IRIS survey submissions Sheet (Apps Script web app, version 1).
 * The same URL can be used for both surveys (one Google Sheet with three tabs) or two different URLs. */
window.IRIS_SURVEY_CONFIG = {
  iris: { endpoint: "https://script.google.com/macros/s/AKfycby_dL0PUXXh5IxYk1qKaObWLpONhUjAMGVpnjgWInkwxXS3E6lu_m62Rz4I8nDrE9AH/exec" },
  mb: { endpoint: "https://script.google.com/macros/s/AKfycby_dL0PUXXh5IxYk1qKaObWLpONhUjAMGVpnjgWInkwxXS3E6lu_m62Rz4I8nDrE9AH/exec" },
  survey123: "https://arcg.is/arbz90"
};