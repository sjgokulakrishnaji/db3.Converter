// ==========================================
// ui.js
// Handles UI Rendering
// ==========================================

// Render table list in sidebar
function renderTableList(tableNames) {

    const tableList = document.getElementById("tableList");

    tableList.innerHTML = "";

    tableNames.forEach(tableName => {

        const li = document.createElement("li");

        li.textContent =
            `${tableName} (${getRowCount(tableName)} rows)`;

        li.onclick = () => {

            document.querySelectorAll("#tableList li")
                .forEach(item => item.classList.remove("active"));

            li.classList.add("active");

            selectTable(tableName);

        };

        tableList.appendChild(li);

    });

    // Automatically select first table
    if (tableNames.length > 0) {

        tableList.firstChild.classList.add("active");

        selectTable(tableNames[0]);

    }

}



// ==========================================
// Render Preview Table
// ==========================================
function renderTable(tableName) {

    const table = getTable(tableName);

    if (!table)
        return;

    const preview = document.getElementById("previewTable");

    preview.innerHTML = "";

    // ---------- HEADER ----------

    const thead = document.createElement("thead");

    const headRow = document.createElement("tr");

    table.columns.forEach(column => {

        const th = document.createElement("th");

        th.textContent = column;

        headRow.appendChild(th);

    });

    thead.appendChild(headRow);

    preview.appendChild(thead);

    // ---------- BODY ----------

    const tbody = document.createElement("tbody");

    table.rows.forEach(row => {

        const tr = document.createElement("tr");

        row.forEach(value => {

            const td = document.createElement("td");

            td.textContent = value;

            tr.appendChild(td);

        });

        tbody.appendChild(tr);

    });

    preview.appendChild(tbody);

    updateDatabaseInfo(tableName);

}



// ==========================================
// Search Table
// ==========================================
function searchCurrentTable() {

    const tableName = getCurrentTable();

    if (!tableName)
        return;

    const keyword =
        document.getElementById("searchBox").value;

    const table = getTable(tableName);

    const rows =
        keyword === ""
            ? table.rows
            : searchTable(tableName, keyword);

    const preview =
        document.getElementById("previewTable");

    preview.innerHTML = "";

    // Header

    const thead =
        document.createElement("thead");

    const headerRow =
        document.createElement("tr");

    table.columns.forEach(col => {

        const th =
            document.createElement("th");

        th.textContent = col;

        headerRow.appendChild(th);

    });

    thead.appendChild(headerRow);

    preview.appendChild(thead);

    // Body

    const tbody =
        document.createElement("tbody");

    rows.forEach(row => {

        const tr =
            document.createElement("tr");

        row.forEach(cell => {

            const td =
                document.createElement("td");

            td.textContent = cell;

            tr.appendChild(td);

        });

        tbody.appendChild(tr);

    });

    preview.appendChild(tbody);

}



// ==========================================
// Update Database Information
// ==========================================
function updateDatabaseInfo(tableName) {

    const info =
        document.getElementById("databaseInfo");

    const rows =
        getRowCount(tableName);

    const cols =
        getColumnCount(tableName);

    info.innerHTML = `
        <strong>Current Table:</strong> ${tableName}
        &nbsp;&nbsp;|&nbsp;&nbsp;
        <strong>Rows:</strong> ${rows}
        &nbsp;&nbsp;|&nbsp;&nbsp;
        <strong>Columns:</strong> ${cols}
    `;

}



// ==========================================
// Clear Preview
// ==========================================
function clearPreview() {

    document.getElementById("previewTable").innerHTML = "";

}



// ==========================================
// Refresh Current Table
// ==========================================
function refreshCurrentTable() {

    const table =
        getCurrentTable();

    if (table)
        renderTable(table);

}



// ==========================================
// Search Event
// ==========================================
document.addEventListener("DOMContentLoaded", () => {

    document
        .getElementById("searchBox")
        .addEventListener("keyup", searchCurrentTable);

});