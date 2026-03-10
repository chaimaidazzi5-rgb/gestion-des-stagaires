const studentForm = document.getElementById("studentForm");
const studentTableBody = document.getElementById("studentTableBody");
const filterGroup = document.getElementById("filterGroup");

const nom = document.getElementById("nom");
const age = document.getElementById("age");
const email = document.getElementById("email");
const groupe = document.getElementById("groupe");
const studentIndex = document.getElementById("studentIndex");

let students = JSON.parse(localStorage.getItem("students")) || [];

function saveToLocalStorage() {
  localStorage.setItem("students", JSON.stringify(students));
}

function displayStudents() {
  studentTableBody.innerHTML = "";

  const selectedGroup = filterGroup.value;

  const filteredStudents =
    selectedGroup === "Tous"
      ? students
      : students.filter(student => student.groupe === selectedGroup);

  filteredStudents.forEach((student, index) => {
    const realIndex = students.findIndex(
      s =>
        s.nom === student.nom &&
        s.age === student.age &&
        s.email === student.email &&
        s.groupe === student.groupe
    );

    const row = `
      <tr>
        <td>${student.nom}</td>
        <td>${student.age}</td>
        <td>${student.email}</td>
        <td>${student.groupe}</td>
        <td>
          <button class="btn-modifier" onclick="editStudent(${realIndex})">Modifier</button>
          <button class="btn-supprimer" onclick="deleteStudent(${realIndex})">Supprimer</button>
        </td>
      </tr>
    `;
    studentTableBody.innerHTML += row;
  });
}

studentForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const studentData = {
    nom: nom.value,
    age: age.value,
    email: email.value,
    groupe: groupe.value
  };

  if (studentIndex.value === "") {
    students.push(studentData);
  } else {
    students[studentIndex.value] = studentData;
    studentIndex.value = "";
  }

  saveToLocalStorage();
  displayStudents();
  studentForm.reset();
});

function editStudent(index) {
  nom.value = students[index].nom;
  age.value = students[index].age;
  email.value = students[index].email;
  groupe.value = students[index].groupe;
  studentIndex.value = index;
}

function deleteStudent(index) {
  if (confirm("Voulez-vous vraiment supprimer cet étudiant ?")) {
    students.splice(index, 1);
    saveToLocalStorage();
    displayStudents();
  }
}

filterGroup.addEventListener("change", displayStudents);

displayStudents();