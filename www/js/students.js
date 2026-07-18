/* ==========================================
   STUDENT MANAGEMENT
   CREATIONS OF DEV
========================================== */

const studentTable =
document.getElementById("studentTable");

const addStudentBtn =
document.getElementById("addStudent");

const studentInput =
document.getElementById("studentName");

const searchInput =
document.getElementById("searchStudent");

addStudentBtn.onclick = () => {

    const name = studentInput.value.trim();

    if(name===""){

        alert("Enter student name");

        return;

    }

    addStudent(name);

    studentInput.value="";

    refreshApp();

};

function renderStudents(filter=""){

    studentTable.innerHTML="";

    let students=[...getStudents()];

    students.sort((a,b)=>

        a.name.localeCompare(b.name)

    );

    students.forEach((student,index)=>{

        if(

            !student.name

            .toLowerCase()

            .includes(filter.toLowerCase())

        ) return;

        const row=document.createElement("tr");

        row.innerHTML=`

        <td>${index+1}</td>

        <td>${student.name}</td>

        <td>

        <button class="edit-btn"

        onclick="editStudent(${student.id})">

        ✏️

        </button>

        </td>

        <td>

        <button class="delete-btn"

        onclick="removeStudent(${student.id})">

        🗑️

        </button>

        </td>

        `;

        studentTable.appendChild(row);

    });

}

function editStudent(id){

    const student=getStudents()

    .find(s=>s.id===id);

    const name=prompt(

        "Student Name",

        student.name

    );

    if(!name) return;

    updateStudent(id,name);

    refreshApp();

}

function removeStudent(id){

    if(

        !confirm(

        "Delete Student?"

        )

    ) return;

    deleteStudent(id);

    refreshApp();

}

searchInput.oninput=()=>{

    renderStudents(

        searchInput.value

    );

};

renderStudents();