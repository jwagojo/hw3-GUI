document.addEventListener("DOMContentLoaded", function() {
    const form = document.getElementById("table-form");
    const errorMessage = document.getElementById("error-message");
    const tableContainer = document.getElementById("table-container");
    form.addEventListener("submit", function(event) {
        event.preventDefault();
        generateTable();
    });

    function generateTable() {
        errorMessage.textContent = "";
        tableContainer.innerHTML = "";
        const minCol = document.getElementById("min-col").valueAsNumber;
        const maxCol = document.getElementById("max-col").valueAsNumber;
        const minRow = document.getElementById("min-row").valueAsNumber;
        const maxRow = document.getElementById("max-row").valueAsNumber;
        if (isNaN(minCol) || isNaN(maxCol) || isNaN(minRow) || isNaN(maxRow)) {
            errorMessage.textContent = "Please enter valid numbers in all fields.";
            return;
        }
        if (minCol < -50 || maxCol > 50 || minRow < -50 || maxRow > 50 ||
            minCol > 50 || maxCol < -50 || minRow > 50 || maxRow < -50) {
            errorMessage.textContent = "All values must be between -50 and 50.";
            return;
        }
        if (minCol > maxCol) {
            errorMessage.textContent = "Minimum Column value must be less than or equal to Maximum Column value.";
            return;
        }
        if (minRow > maxRow) {
            errorMessage.textContent = "Minimum Row value must be less than or equal to Maximum Row value.";
            return;
        }
        let table = document.createElement("table");
        let thead = document.createElement("thead");
        let tbody = document.createElement("tbody");
        let headerRow = document.createElement("tr");
        let blankHeader = document.createElement("th");
        headerRow.appendChild(blankHeader);
        for (let i = minCol; i <= maxCol; i++) {
            let colHeader = document.createElement("th");
            colHeader.textContent = i;
            headerRow.appendChild(colHeader);
        }
        thead.appendChild(headerRow);
        table.appendChild(thead);
        for (let i = minRow; i <= maxRow; i++) {
            let bodyRow = document.createElement("tr");
            let rowHeader = document.createElement("th");
            rowHeader.textContent = i;
            bodyRow.appendChild(rowHeader);
            for (let j = minCol; j <= maxCol; j++) {
                let cell = document.createElement("td");
                cell.textContent = i * j;
                bodyRow.appendChild(cell);
            }
            tbody.appendChild(bodyRow);
        }
        table.appendChild(tbody);
        tableContainer.appendChild(table);
    }
});