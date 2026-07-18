/* ==========================================
   ATTENDANCE MANAGER
   REPORTS
   CREATIONS OF DEV
========================================== */

const reportTable = document.getElementById("reportTable");

/* -----------------------------
   Render Reports
------------------------------ */

function renderReports() {

    reportTable.innerHTML = "";

    const students = getStudents();

    const year = Number(yearSelect.value);

    const month = Number(monthSelect.value);

    students.forEach(student => {

        const report = getStudentReport(

            student.id,

            year,

            month

        );

        const row = document.createElement("tr");

        row.innerHTML = `

        <td>${student.name}</td>

        <td>${report.present}</td>

        <td>${report.absent}</td>

        <td>${report.leave}</td>

        <td>${report.percentage}%</td>

        `;

        reportTable.appendChild(row);

    });

}