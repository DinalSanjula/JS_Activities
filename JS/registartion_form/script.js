const studentName = document.getElementById("studentName");
const course = document.getElementById("course");
const registerBtn = document.getElementById("registerBtn");
const studentList = document.getElementById("studentList");
const total = document.getElementById("total");

let studentCount = 0;

registerBtn.addEventListener("click", function () {

    const name = studentName.value;
    const selectedCourse = course.value;

    if (name === "" || selectedCourse === "") {
        alert("Please fill all fields.");
        return;
    }

    const row = document.createElement("tr");

    const nameCell = document.createElement("td");
    nameCell.textContent = name;

    const courseCell = document.createElement("td");
    courseCell.textContent = selectedCourse;

    const actionCell = document.createElement("td");

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("delete-btn");

    deleteBtn.addEventListener("click", function () {
        row.remove();
        studentCount--;
        total.textContent = studentCount;
    });

    actionCell.appendChild(deleteBtn);

    row.appendChild(nameCell);
    row.appendChild(courseCell);
    row.appendChild(actionCell);

    studentList.appendChild(row);

    studentCount++;
    total.textContent = studentCount;

    studentName.value = "";
    course.value = "";
});