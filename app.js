const filterInput = document.getElementById("filterinput");
const directionSelect = document.getElementById("directionSelect");
const bootstrapStylesheet = document.getElementById("bootstrap-css");

const bootstrapStylesheets = {
  ltr: {
    href: "https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css",
    integrity: "sha384-sRIl4kxILFvY47J16cr9ZwB07vP4J8+LH7qKQnuqkuIAvNWLzeN8tE5YBujZqJLB",
  },
  rtl: {
    href: "https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.rtl.min.css",
    integrity: "sha384-CfCrinSRH2IR6a4e6fy2q6ioOX7O6Mtm1L9vRvFZ1trBncWmMePhzvafv7oIcWiW",
  },
};

function setTextDirection(direction) {
  const selectedDirection = direction === "rtl" ? "rtl" : "ltr";
  const stylesheet = bootstrapStylesheets[selectedDirection];

  document.documentElement.dir = selectedDirection;
  directionSelect.value = selectedDirection;
  bootstrapStylesheet.integrity = stylesheet.integrity;
  bootstrapStylesheet.href = stylesheet.href;
}

setTextDirection(document.documentElement.dir);
directionSelect.addEventListener("change", function() {
  setTextDirection(directionSelect.value);
});

filterInput.addEventListener("input", function() {
  const filterValue = filterInput.value.trim().toLocaleLowerCase("de");

  const rows = document.querySelectorAll("#co2Table tbody tr");

  rows.forEach(function(row) {
    const text = row.textContent.toLocaleLowerCase("de");

    if (text.includes(filterValue)) {
      row.style.display = "";
    } else {
      row.style.display = "none";
    }
  });
});

// Merkt sich, ob gerade aufsteigend oder absteigend sortiert wird
let sortDirection = {};

function sortable(columnIndex) {
  const table = document.getElementById("co2Table");
  const tbody = table.querySelector("tbody");
  const rows = Array.from(tbody.querySelectorAll("tr"));

  // Beim ersten Klick aufsteigend, beim zweiten absteigend, usw.
  sortDirection[columnIndex] = sortDirection[columnIndex] === "asc" ? "desc" : "asc";
  const direction = sortDirection[columnIndex] === "asc" ? 1 : -1;

  // Spalte 2 = CO2, Spalte 3 = Jahr -> beides Zahlen!
  const isNumeric = columnIndex === 2 || columnIndex === 3;

  rows.sort(function(a, b) {
    let cellA = a.children[columnIndex].textContent.trim();
    let cellB = b.children[columnIndex].textContent.trim();

    if (isNumeric) {
      return (Number(cellA) - Number(cellB)) * direction;
    } else {
      return cellA.localeCompare(cellB, "de") * direction;
    }
  });

  // Ohne innerHTML = "", damit keine Event-Listener verloren gehen
  // und kein Code injiziert werden kann
  rows.forEach(function(row) {
    tbody.appendChild(row);
  });
}