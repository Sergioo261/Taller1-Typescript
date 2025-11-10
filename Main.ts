const seriesTbody = document.getElementById("series-tbody") as HTMLTableSectionElement;
const avgSeasonsElm = document.getElementById("avg-seasons") as HTMLTableCellElement;

// Llamar funciones principales
renderSeriesInTable(series);
showAverageSeasons(series);

/**
 * Pone las series en la tabla
 */
function renderSeriesInTable(seriesList: Serie[]): void {
  console.log("Rendering series...");
  seriesTbody.innerHTML = "";

  seriesList.forEach(serie => {
    let trElement: HTMLTableRowElement = document.createElement("tr");

    let tdId: HTMLTableCellElement = document.createElement("td");
    tdId.innerText = serie.id.toString();

    let tdName: HTMLTableCellElement = document.createElement("td");
    tdName.innerText = serie.name;

    let tdChannel: HTMLTableCellElement = document.createElement("td");
    tdChannel.innerText = serie.channel;

    let tdSeasons: HTMLTableCellElement = document.createElement("td");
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
function showAverageSeasons(seriesList: Serie[]): void {
  if (seriesList.length === 0) {
    avgSeasonsElm.innerText = "No hay series registradas.";
    return;
  }

  const totalSeasons = seriesList.reduce((acc, serie) => acc + serie.seasons, 0);
  const average = totalSeasons / seriesList.length;

  avgSeasonsElm.innerText = `Promedio de temporadas: ${average.toFixed(2)}`;
}
