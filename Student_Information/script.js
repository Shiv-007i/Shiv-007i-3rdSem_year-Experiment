const form = document.getElementById("studentForm")
const students = document.getElementById("students")

function addStudent(...values){
    const row = students.insertRow()
    values.forEach((value) => {
        row.insertCell().textContent = value
    })
}

addStudent("Shivendra", 101, "CSE", 3)

form.addEventListener("submit", (e) => {
    e.preventDefault()
    addStudent(form.name.value, form.rollno.value, form.branch.value, form.semester.value)
    form.reset()
})
