// ==========================================
// app.js
// Main Application Controller
// ==========================================


// Accepted database extensions
const allowedExtensions = [
    ".db3",
    ".sqlite",
    ".db"
];


// ==========================================
// Initialize Application
// ==========================================
document.addEventListener("DOMContentLoaded", () => {


    const fileInput =
        document.getElementById("dbFile");


    const browseButton =
        document.getElementById("browseBtn");


    const dropZone =
        document.getElementById("dropZone");



    // -------------------------------
    // Browse Button Click
    // -------------------------------

    browseButton.addEventListener(
        "click",
        () => {

            fileInput.click();

        }
    );



    // -------------------------------
    // File Selected
    // -------------------------------

    fileInput.addEventListener(
        "change",
        event => {

            const file =
                event.target.files[0];

            if (file) {

                openDatabaseFile(file);

            }

        }
    );



    // -------------------------------
    // Drag Over
    // -------------------------------

    dropZone.addEventListener(
        "dragover",
        event => {

            event.preventDefault();

            dropZone.classList.add(
                "dragover"
            );

        }
    );



    // -------------------------------
    // Drag Leave
    // -------------------------------

    dropZone.addEventListener(
        "dragleave",
        () => {

            dropZone.classList.remove(
                "dragover"
            );

        }
    );



    // -------------------------------
    // Drop File
    // -------------------------------

    dropZone.addEventListener(
        "drop",
        event => {

            event.preventDefault();


            dropZone.classList.remove(
                "dragover"
            );


            const file =
                event.dataTransfer.files[0];


            if (file) {

                openDatabaseFile(file);

            }

        }
    );


});




// ==========================================
// Open Database File
// ==========================================
async function openDatabaseFile(file) {


    if (!validateDatabaseFile(file)) {

        alert(
            "Please upload a valid DB3 / SQLite file."
        );

        return;

    }


    try {


        // Clear previous database

        clearDatabase();



        // Load new database

        await loadDatabase(file);



        console.log(
            "Database loaded:",
            file.name
        );


    }
    catch(error) {


        console.error(
            "Database loading failed:",
            error
        );


        alert(
            "Failed to load database."
        );


    }


}



// ==========================================
// Validate File Extension
// ==========================================
function validateDatabaseFile(file) {


    const fileName =
        file.name.toLowerCase();


    return allowedExtensions.some(
        ext =>
            fileName.endsWith(ext)
    );

}



// ==========================================
// Application Status
// ==========================================
function showMessage(message) {


    const info =
        document.getElementById(
            "databaseInfo"
        );


    info.innerHTML =
        message;

}