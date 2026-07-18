/* ==========================================
   ATTENDANCE MANAGER
   STORAGE MODULE
   CREATIONS OF DEV
========================================== */

const STORAGE_KEY = "attendance_manager_v1";

/* -----------------------------
   Default App Data
------------------------------ */

const defaultData = {
    session: "",
    students: [],
    attendance: {}
};

let appData = loadData();

/* -----------------------------
   Load Data
------------------------------ */

function loadData() {

    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) {
        return JSON.parse(JSON.stringify(defaultData));
    }

    try {
        return JSON.parse(saved);
    } catch (e) {
        console.error("Storage Error:", e);
        return JSON.parse(JSON.stringify(defaultData));
    }

}

/* -----------------------------
   Save Data
------------------------------ */

function saveData() {

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(appData)
    );

}

/* -----------------------------
   Session
------------------------------ */

function setSession(name) {

    appData.session = name.trim();

    saveData();

}

function getSession() {

    return appData.session;

}

/* -----------------------------
   Students
------------------------------ */

function getStudents() {

    return appData.students;

}

function addStudent(name) {

    const student = {

        id: Date.now(),

        name: name.trim()

    };

    appData.students.push(student);

    saveData();

}

function updateStudent(id, newName) {

    const student = appData.students.find(s => s.id === id);

    if (!student) return;

    student.name = newName.trim();

    saveData();

}

function deleteStudent(id) {

    appData.students = appData.students.filter(

        student => student.id !== id

    );

    delete appData.attendance[id];

    saveData();

}

/* -----------------------------
   Attendance
------------------------------ */

/*

attendance structure

attendance = {

studentId : {

"2026-07" : {

1:"P",

2:"A",

3:"L"

}

}

}

*/

function setAttendance(studentId, year, month, day, value) {

    const key = `${year}-${month}`;

    if (!appData.attendance[studentId]) {

        appData.attendance[studentId] = {};

    }

    if (!appData.attendance[studentId][key]) {

        appData.attendance[studentId][key] = {};

    }

    if (value === "") {

        delete appData.attendance[studentId][key][day];

    } else {

        appData.attendance[studentId][key][day] = value;

    }

    saveData();

}


function getAttendance(studentId, year, month, day) {

    const key = `${year}-${month}`;

    return (

        appData.attendance?.[studentId]?.[key]?.[day]

        || ""

    );

}

function getMonthlyAttendance(studentId, year, month) {

    const key = `${year}-${month}`;

    return (

        appData.attendance?.[studentId]?.[key]

        || {}

    );

}

/* -----------------------------
   Reports
------------------------------ */

function getStudentReport(studentId, year, month) {

    const attendance = getMonthlyAttendance(

        studentId,

        year,

        month

    );

    let present = 0;

    let absent = 0;

    let leave = 0;

    Object.values(attendance).forEach(status => {

        if (status === "P") present++;

        else if (status === "A") absent++;

        else if (status === "L") leave++;

    });

    const total = present + absent + leave;

    const percentage = total === 0

        ? 0

        : ((present + leave) / total * 100).toFixed(2);

    return {

        present,

        absent,

        leave,

        percentage

    };

}

/* -----------------------------
   Dashboard
------------------------------ */

function getStudentCount() {

    return appData.students.length;

}