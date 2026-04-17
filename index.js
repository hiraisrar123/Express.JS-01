const express = require("express");
const app = express();

app.use(express.json());

let students = [
    {id: 1, name: "Hira", age: 20},
    { id: 2, name: "Sara", age: 21 }
];
// Create
app.post("/students", (req, res) => {
  const newStudent = req.body;
  students.push(newStudent);
res.json({ message: "Student added", data: students });});
// Read

app.get("/students", (req, res) => {
  res.json(students);
});
// Update
app.put("/students/:id", (req, res) => {
  const id = parseInt(req.params.id);

  let student = students.find(s => s.id === id);

  // 🔴 yeh add karo
  if (!req.body || !req.body.name || !req.body.age) {
    return res.json({ message: "Body data missing" });
  }

  if (student) {
    student.name = req.body.name;
    student.age = req.body.age;
    res.json(student);
  } else {
    res.json({ message: "Not found" });
  }
});
// Delete
app.delete("/students/:id", (req, res) => {
    const id = parseInt(req.params.id);
    students = students.filter( s => s.id !== id);
    res.json(students);
});

app.listen(3000,()=> console.log("Server running"));