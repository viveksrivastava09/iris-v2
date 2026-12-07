/* IRIS v5 survey settings.
 * endpoint: the Google Apps Script web-app URL (ends in /exec) that stores submissions. See SDM_v5/backend/SETUP.md.
 * While an endpoint is empty, that survey's form can be previewed but not sent, and live results are not shown.
 * The same URL can be used for both surveys (one Google Sheet with three tabs) or two different URLs. */
window.IRIS_SURVEY_CONFIG = {
  iris: { endpoint: "" },
  mb: { endpoint: "" },
  survey123: "https://arcg.is/arbz90"
};