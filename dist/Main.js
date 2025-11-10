var seriesTbody = document.getElementById("series-tbody");
var avgSeasonsElm = document.getElementById("avg-seasons");
// Llamar funciones principales
renderSeriesInTable(series);
showAverageSeasons(series);
/**
 * Pone las series en la tabla
 */
function renderSeriesInTable(seriesList) {
    console.log("Rendering series...");
    seriesTbody.innerHTML = "";
    seriesList.forEach(function (serie) {
        var trElement = document.createElement("tr");
        var tdId = document.createElement("td");
        tdId.innerText = serie.id.toString();
        var tdName = document.createElement("td");
        tdName.innerText = serie.name;
        var tdChannel = document.createElement("td");
        tdChannel.innerText = serie.channel;
        var tdSeasons = document.createElement("td");
        tdSeasons.innerText = serie.seasons.toString();
        trElement.appendChild(tdId);
        trElement.appendChild(tdName);
        trElement.appendChild(tdChannel);
        trElement.appendChild(tdSeasons);
        seriesTbody.appendChild(trElement);
    });
}
/**
 * Calcula y muestra el promedio de temporadas
 */
function showAverageSeasons(seriesList) {
    if (seriesList.length === 0) {
        avgSeasonsElm.innerText = "No hay series registradas.";
        return;
    }
    var totalSeasons = seriesList.reduce(function (acc, serie) { return acc + serie.seasons; }, 0);
    var average = totalSeasons / seriesList.length;
    avgSeasonsElm.innerText = "Promedio de temporadas: ".concat(average.toFixed(2));
}
