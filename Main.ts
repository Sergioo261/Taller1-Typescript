const seriesTbody: HTMLElement = document.getElementById("series-tbody")!;
const averageSeasonsElement: HTMLElement = document.getElementById("average-seasons")!;

renderSeriesInTable(series);
renderAverageSeasons(series);

function renderSeriesInTable(seriesList: Serie[]): void {
  seriesList.forEach((serie: Serie) => {
    const trElement: HTMLTableRowElement = document.createElement("tr");
    trElement.innerHTML = `
      <th scope="row">${serie.id}</th>
      <td>${serie.name}</td>
      <td>${serie.channel}</td>
      <td>${serie.seasons}</td>
    `;
    seriesTbody.appendChild(trElement);
  });
}

function renderAverageSeasons(seriesList: Serie[]): void {
  averageSeasonsElement.innerText =
    "Seasons average: " + calculateAverageSeasons(seriesList).toFixed(0);
}

function calculateAverageSeasons(seriesList: Serie[]): number {
  let totalSeasons: number = 0;

  seriesList.forEach((serie: Serie) => {
    totalSeasons += serie.seasons;
  });

  return totalSeasons / seriesList.length;
}
