const results = [
  {
    period: "202608300000001",
    number: 5,
    size: "Big",
    color: "green"
  },
  {
    period: "202608300000002",
    number: 4,
    size: "Small",
    color: "red"
  },
  {
    period: "202608300000003",
    number: 9,
    size: "Big",
    color: "green"
  },
  {
    period: "202608300000004",
    number: 0,
    size: "Small",
    color: "red"
  }
];

const historyList = document.getElementById("historyList");

results.forEach(result => {

  const row = document.createElement("div");

  row.className = "row";

  row.innerHTML = `
    <span>${result.period}</span>

    <span class="number ${result.color}">
      ${result.number}
    </span>

    <span>${result.size}</span>

    <span class="${result.color}">
      ●
    </span>
  `;

  historyList.appendChild(row);
});