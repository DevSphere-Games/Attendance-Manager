/* ==========================================
   ATTENDANCE MANAGER
   MAIN APP
   CREATIONS OF DEV
========================================== */

// ----------------------------
// Elements
// ----------------------------

const pages = document.querySelectorAll(".page");
const navButtons = document.querySelectorAll(".nav-btn");

const sessionInput = document.getElementById("sessionInput");
const saveSessionBtn = document.getElementById("saveSession");

const studentCount = document.getElementById("studentCount");
const currentSession = document.getElementById("currentSession");
const currentMonth = document.getElementById("currentMonth");

const monthSelect = document.getElementById("monthSelect");
const yearSelect = document.getElementById("yearSelect");

// ----------------------------
// Month Names
// ----------------------------

const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December"
];

// ----------------------------
// Navigation
// ----------------------------

navButtons.forEach(button => {

    if (!button.dataset.page) return;

    button.addEventListener("click", () => {

        navButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        pages.forEach(page =>
            page.classList.remove("active-page")
        );

        document
            .getElementById(button.dataset.page)
            .classList.add("active-page");

        if (button.dataset.page === "attendance") {
            if (typeof renderAttendance === "function") {
                renderAttendance();
                renderReports();
            }
        }

        if (button.dataset.page === "reports") {
            if (typeof renderReports === "function") {
                renderReports();
            }
        }

    });

});

// ----------------------------
// Session
// ----------------------------

saveSessionBtn.addEventListener("click", () => {

    const name = sessionInput.value.trim();

    if (name === "") {

        alert("Please enter a session name.");

        return;

    }

    setSession(name);

    updateDashboard();

    alert("Session saved.");

});

// ----------------------------
// Month Dropdown
// ----------------------------

months.forEach((month, index) => {

    const option = document.createElement("option");

    option.value = index + 1;

    option.textContent = month;

    monthSelect.appendChild(option);

});

// ----------------------------
// Year Dropdown
// ----------------------------

const currentYear = new Date().getFullYear();

for (let y = currentYear - 2; y <= currentYear + 5; y++) {

    const option = document.createElement("option");

    option.value = y;

    option.textContent = y;

    yearSelect.appendChild(option);

}

// ----------------------------
// Default Selected Month
// ----------------------------

monthSelect.value = new Date().getMonth() + 1;

yearSelect.value = currentYear;

// ----------------------------
// Dashboard
// ----------------------------

function updateDashboard() {

    studentCount.textContent = getStudentCount();

    currentSession.textContent =
        getSession() || "None";

    sessionInput.value =
        getSession();

    currentMonth.textContent =
        months[monthSelect.value - 1];

}

// ----------------------------
// Attendance Refresh
// ----------------------------

monthSelect.addEventListener("change", () => {

    updateDashboard();

    if (typeof renderAttendance === "function") {
        renderAttendance();
        renderReports();
    }

});

yearSelect.addEventListener("change", () => {

    if (typeof renderAttendance === "function") {
        renderAttendance();
        renderReports();
    }

});

// ----------------------------
// Initial Load
// ----------------------------

updateDashboard();

/* -----------------------------
   Initial Report
------------------------------ */

renderReports();

/* -----------------------------
   Refresh All
------------------------------ */

function refreshApp() {

    updateDashboard();

    if (typeof renderStudents === "function")
        renderStudents();

    if (typeof renderAttendance === "function")
        renderAttendance();

    if (typeof renderReports === "function")
        renderReports();

}