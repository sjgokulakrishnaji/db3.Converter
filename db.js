// ================================
// DB3 Converter - db.js
// ================================

// Global variables
let SQL = null;
let db = null;

// Stores all tables
let databaseTables = {};

// Current selected table
let currentTable = null;


// ================================
// Initialize SQL.js
// ================================
async function initDatabaseEngine() {

    SQL = await initSqlJs({

        // locateFile: file => "libs/" + file
        locateFile: file => "https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.3/" + file

    });

}


// ================================
// Open SQLite Database
// ================================
async function loadDatabase(file) {

    try {

        const arrayBuffer = await file.arrayBuffer();

        const uint8Array = new Uint8Array(arrayBuffer);

        db = new SQL.Database(uint8Array);

        document.getElementById("databaseInfo").innerHTML =
            `
            Database :
            <strong>${file.name}</strong>
            `;

        loadTables();

    }
    catch (error) {

        alert("Unable to open database.");

        console.error(error);

    }

}


// ================================
// Load Table Names
// ================================
function loadTables() {

    databaseTables = {};

    const query =

        `
        SELECT name
        FROM sqlite_master
        WHERE type='table'
        ORDER BY name;
        `;

    const result = db.exec(query);

    if (result.length === 0) {

        alert("No tables found.");

        return;

    }

    const tableNames = result[0].values.map(row => row[0]);

    tableNames.forEach(name => {

        databaseTables[name] = getTableData(name);

    });

    renderTableList(tableNames);

}


// ================================
// Read Table Data
// ================================
function getTableData(tableName) {

    const query =

        `SELECT * FROM "${tableName}"`;

    const result = db.exec(query);

    if (result.length === 0) {

        return {

            columns: [],

            rows: []

        };

    }

    return {

        columns: result[0].columns,

        rows: result[0].values

    };

}


// ================================
// Get Table List
// ================================
function getTableNames() {

    return Object.keys(databaseTables);

}


// ================================
// Get One Table
// ================================
function getTable(tableName) {

    return databaseTables[tableName];

}


// ================================
// Select Table
// ================================
function selectTable(tableName) {

    currentTable = tableName;

    renderTable(tableName);

}


// ================================
// Reload Database
// ================================
function clearDatabase() {

    databaseTables = {};

    currentTable = null;

    if (db) {

        db.close();

        db = null;

    }

}


// ================================
// Row Count
// ================================
function getRowCount(tableName) {

    if (!databaseTables[tableName])

        return 0;

    return databaseTables[tableName].rows.length;

}


// ================================
// Column Count
// ================================
function getColumnCount(tableName) {

    if (!databaseTables[tableName])

        return 0;

    return databaseTables[tableName].columns.length;

}


// ================================
// Get Current Table
// ================================
function getCurrentTable() {

    return currentTable;

}


// ================================
// Search Table
// ================================
function searchTable(tableName, keyword) {

    const table = databaseTables[tableName];

    if (!table)

        return [];

    keyword = keyword.toLowerCase();

    return table.rows.filter(row =>

        row.some(value =>

            String(value).toLowerCase().includes(keyword)

        )

    );

}


// ================================
// Execute Custom SQL
// ================================
function executeSQL(sql) {

    try {

        return db.exec(sql);

    }

    catch (e) {

        console.error(e);

        alert(e.message);

        return [];

    }

}


// ================================
// Export Helpers
// ================================
function getDatabase() {

    return db;

}

function getDatabaseTables() {

    return databaseTables;

}


// ================================
// Initialize SQL Engine
// ================================
window.addEventListener("load", async () => {

    await initDatabaseEngine();

    console.log("SQL.js Ready");

});