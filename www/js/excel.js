/* ==========================================
   ATTENDANCE MANAGER
   EXCEL EXPORT
   CREATIONS OF DEV
========================================== */

const exportBtn = document.getElementById("exportBtn");

exportBtn.addEventListener("click", exportExcel);

function exportExcel() {

    const students = getStudents();

    if (students.length === 0) {
        alert("No students to export.");
        return;
    }

    const year = Number(yearSelect.value);
    const month = Number(monthSelect.value);

    const days = new Date(year, month, 0).getDate();

    const months = [
        "January","February","March","April","May","June",
        "July","August","September","October","November","December"
    ];

    let sheetData = [];

    // ----------------------------
    // Header Row
    // ----------------------------

    let header = ["Student"];

    for (let d = 1; d <= days; d++) {

        const date = new Date(year, month - 1, d);

        const weekday = date.toLocaleDateString(
            "en-US",
            { weekday: "short" }
        );

        header.push(`${d} ${weekday}`);

    }

    header.push("Present");
    header.push("Absent");
    header.push("Leave");
    header.push("Attendance %");

    sheetData.push(header);

    // ----------------------------
    // Student Rows
    // ----------------------------

    students
        .sort((a,b)=>a.name.localeCompare(b.name))
        .forEach(student=>{

        let row = [];

        row.push(student.name);

        for(let d=1; d<=days; d++){

            row.push(
                getAttendance(
                    student.id,
                    year,
                    month,
                    d
                )
            );

        }

        const report = getStudentReport(
            student.id,
            year,
            month
        );

        row.push(report.present);
        row.push(report.absent);
        row.push(report.leave);
        row.push(report.percentage + "%");

        sheetData.push(row);

    });

    // ----------------------------
    // Workbook
    // ----------------------------

    const workbook = XLSX.utils.book_new();

    const worksheet = XLSX.utils.aoa_to_sheet(sheetData);

    // Auto column width
    worksheet["!cols"] = header.map((_, index) => ({
        wch: index === 0 ? 25 : 10
    }));

    XLSX.utils.book_append_sheet(
        workbook,
        worksheet,
        "Attendance"
    );

    XLSX.writeFile(
        workbook,
        `Attendance_${months[month-1]}_${year}.xlsx`
    );

}