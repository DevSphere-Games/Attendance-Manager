/* ==========================================
   ATTENDANCE MANAGER
   ATTENDANCE MODULE
   CREATIONS OF DEV
========================================== */

const attendanceTable = document.getElementById("attendanceTable");

/* -----------------------------
   Days In Month
------------------------------ */

function getDaysInMonth(year, month) {
    return new Date(year, month, 0).getDate();
}

/* -----------------------------
   Render Attendance Grid
------------------------------ */

function renderAttendance() {

    attendanceTable.innerHTML = "";

    const students = getStudents();
    students.sort((a, b) => a.name.localeCompare(b.name));

    const year = Number(yearSelect.value);
    const month = Number(monthSelect.value);

    const totalDays = getDaysInMonth(year, month);

    // Header
    const header = document.createElement("tr");

    const first = document.createElement("th");
    first.textContent = "Student";
    first.className = "student-column";
    header.appendChild(first);

    for (let d = 1; d <= totalDays; d++) {

    const th = document.createElement("th");

    const date = new Date(year, month - 1, d);

    const weekday = date.toLocaleDateString(
        "en-US",
        { weekday: "short" }
    );

    th.innerHTML = `
        <div class="day-number">${d}</div>
        <div class="day-name">${weekday}</div>
    `;

    header.appendChild(th);

}

    attendanceTable.appendChild(header);

    // Student Rows
    students.forEach(student => {

        const row = document.createElement("tr");

        const nameCell = document.createElement("td");

        nameCell.textContent = student.name;

        nameCell.className = "student-column";

        row.appendChild(nameCell);

        for (let day = 1; day <= totalDays; day++) {

            const cell = document.createElement("td");

            const value = getAttendance(
                student.id,
                year,
                month,
                day
            );

            cell.textContent = value;

            updateAttendanceCellStyle(cell, value);

            cell.dataset.student = student.id;
            cell.dataset.day = day;

            row.appendChild(cell);

        }

        attendanceTable.appendChild(row);

    });

}

/* -----------------------------
   Cell Colours
------------------------------ */

function updateAttendanceCellStyle(cell, value) {

    cell.classList.remove(
        "present",
        "absent",
        "leave"
    );

    if (value === "P") {

        cell.classList.add("present");

    }

    else if (value === "A") {

        cell.classList.add("absent");

    }

    else if (value === "L") {

        cell.classList.add("leave");

    }

}

/* ==========================================
   ATTENDANCE CLICK HANDLER
========================================== */

const attendanceCycle = ["", "P", "A", "L"];

/* -----------------------------
   Get Next Status
------------------------------ */

function getNextAttendance(current) {

    const index = attendanceCycle.indexOf(current);

    if (index === -1) return "P";

    return attendanceCycle[
        (index + 1) % attendanceCycle.length
    ];

}

/* -----------------------------
   Table Click
------------------------------ */

attendanceTable.addEventListener("click", function (event) {

    const cell = event.target;

    if (cell.tagName !== "TD") return;

    if (!cell.dataset.student) return;

    const studentId = Number(cell.dataset.student);

    const day = Number(cell.dataset.day);

    const year = Number(yearSelect.value);

    const month = Number(monthSelect.value);

    const current = cell.textContent.trim();

    const next = getNextAttendance(current);

    cell.textContent = next;

    updateAttendanceCellStyle(cell, next);

    setAttendance(

        studentId,

        year,

        month,

        day,

        next

    );

    if (typeof renderReports === "function") {

        renderReports();

    }

});