// ==========================================
// export.js
// Handles CSV & Excel Export
// ==========================================


// Download helper
function downloadFile(content, fileName, mimeType) {

    const blob = new Blob([content], {
        type: mimeType
    });

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");

    a.href = url;
    a.download = fileName;

    document.body.appendChild(a);

    a.click();

    document.body.removeChild(a);

    URL.revokeObjectURL(url);

}



// ==========================================
// Export Current Table to CSV
// ==========================================
function exportCurrentTableCSV() {

    const tableName = getCurrentTable();

    if (!tableName) {

        alert("Please select a table.");

        return;

    }

    const table = getTable(tableName);

    let csv = "";

    // Header
    csv += table.columns.join(",") + "\n";

    // Rows
    table.rows.forEach(row => {

        const values = row.map(value => {

            if (value === null)
                return "";

            let text = String(value);

            text = text.replace(/"/g, '""');

            return `"${text}"`;

        });

        csv += values.join(",") + "\n";

    });

    downloadFile(
        csv,
        tableName + ".csv",
        "text/csv"
    );

}



// ==========================================
// Export Current Table to Excel
// ==========================================
function exportCurrentTableExcel() {

    const tableName = getCurrentTable();

    if (!tableName) {

        alert("Please select a table.");

        return;

    }

    const table = getTable(tableName);

    const data = [];

    data.push(table.columns);

    table.rows.forEach(row => {

        data.push(row);

    });

    const workbook = XLSX.utils.book_new();

    const worksheet = XLSX.utils.aoa_to_sheet(data);

    XLSX.utils.book_append_sheet(
        workbook,
        worksheet,
        tableName
    );

    XLSX.writeFile(
        workbook,
        tableName + ".xlsx"
    );

}



// ==========================================
// Export ALL Tables to CSV
// ==========================================
function exportAllCSV() {

    const tables = getDatabaseTables();

    for (const tableName in tables) {

        const table = tables[tableName];

        let csv = "";

        csv += table.columns.join(",") + "\n";

        table.rows.forEach(row => {

            const values = row.map(value => {

                if (value === null)
                    return "";

                let text = String(value);

                text = text.replace(/"/g, '""');

                return `"${text}"`;

            });

            csv += values.join(",") + "\n";

        });

        downloadFile(
            csv,
            tableName + ".csv",
            "text/csv"
        );

    }

}



// ==========================================
// Export ALL Tables to Excel
// ==========================================
function exportAllExcel() {

    const workbook = XLSX.utils.book_new();

    const tables = getDatabaseTables();

    for (const tableName in tables) {

        const table = tables[tableName];

        const data = [];

        data.push(table.columns);

        table.rows.forEach(row => {

            data.push(row);

        });

        const worksheet =
            XLSX.utils.aoa_to_sheet(data);

        XLSX.utils.book_append_sheet(
            workbook,
            worksheet,
            tableName
        );

    }

    XLSX.writeFile(
        workbook,
        "Database.xlsx"
    );

}



// ==========================================
// Attach Button Events
// ==========================================
document.addEventListener("DOMContentLoaded", () => {

    document
        .getElementById("exportCSV")
        .addEventListener("click",
            exportCurrentTableCSV);

    document
        .getElementById("exportExcel")
        .addEventListener("click",
            exportCurrentTableExcel);

    document
        .getElementById("exportAllCSV")
        .addEventListener("click",
            exportAllCSV);

    document
        .getElementById("exportAllExcel")
        .addEventListener("click",
            exportAllExcel);

});