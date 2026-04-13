"use strict";
var seriesTbody = document.getElementById("series-tbody");
var averageSeasonsElement = document.getElementById("average-seasons");
renderSeriesInTable(series);
renderAverageSeasons(series);
function renderSeriesInTable(seriesList) {
    seriesList.forEach(function (serie) {
        var trElement = document.createElement("tr");
        trElement.innerHTML = "\n      <th scope=\"row\">".concat(serie.id, "</th>\n      <td>").concat(serie.name, "</td>\n      <td>").concat(serie.channel, "</td>\n      <td>").concat(serie.seasons, "</td>\n    ");
        seriesTbody.appendChild(trElement);
    });
}
function renderAverageSeasons(seriesList) {
    averageSeasonsElement.innerText =
        "Seasons average: " + calculateAverageSeasons(seriesList).toFixed(0);
}
function calculateAverageSeasons(seriesList) {
    var totalSeasons = 0;
    seriesList.forEach(function (serie) {
        totalSeasons += serie.seasons;
    });
    return totalSeasons / seriesList.length;
}
