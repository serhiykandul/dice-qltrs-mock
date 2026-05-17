// Paste inside Qualtrics.SurveyEngine.addOnLoad(function () { ... });
// Replace YOUR_USERNAME and YOUR_REPO (repo name on GitHub).

var gameBase = "https://YOUR_USERNAME.github.io/YOUR_REPO/index.html";
var url =
  gameBase +
  "?participant_id=" + encodeURIComponent("${e://Field/ResponseID}") +
  "&condition=" + encodeURIComponent("${e://Field/condition}") +
  "&return_address=" + encodeURIComponent("${e://Field/return_url}");
window.location.href = url;
