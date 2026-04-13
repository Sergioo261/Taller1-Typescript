"use strict";
const seriesTbody = document.getElementById("series-tbody");
const averageSeasonsElement = document.getElementById("average-seasons");
renderSeriesInTable(series);
renderAverageSeasons(series);
function renderSeriesInTable(seriesList) {
    seriesList.forEach((serie) => {
        const trElement = document.createElement("tr");
        trElement.innerHTML = `
      <th scope="row">${serie.id}</th>
      <td>${serie.name}</td>
      <td>${serie.channel}</td>
      <td>${serie.seasons}</td>
    `;
        seriesTbody.appendChild(trElement);
    });
}
function renderAverageSeasons(seriesList) {
    averageSeasonsElement.innerText =
        "Seasons average: " + calculateAverageSeasons(seriesList).toFixed(0);
}
function calculateAverageSeasons(seriesList) {
    let totalSeasons = 0;
    seriesList.forEach((serie) => {
        totalSeasons += serie.seasons;
    });
    return totalSeasons / seriesList.length;
}
