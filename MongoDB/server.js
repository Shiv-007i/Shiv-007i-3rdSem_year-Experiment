// Experiment 9: REST API using Express and MongoDB
const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

const studentSchema = new mongoose.Schema({
  rollNo: Number,
  name: { type: String, required: true },
  branch: String,
  semester: Number,
  age: Number,
});
const Student = mongoose.model("Student", studentSchema); // uses the "students" collection

// Add a new student
app.post("/students", async (req, res) => {
  res.status(201).json(await Student.create(req.body));
});

// Retrieve all students
app.get("/students", async (req, res) => {
  res.json(await Student.find());
});

// Update a student by ID
app.put("/students/:id", async (req, res) => {
  const student = await Student.findByIdAndUpdate(req.params.id, req.body, {
    returnDocument: "after",
    runValidators: true,
  });
  if (!student) return res.status(404).json({ message: "Student not found" });
  res.json(student);
});

// Delete a student
app.delete("/students/:id", async (req, res) => {
  const student = await Student.findByIdAndDelete(req.params.id);
  if (!student) return res.status(404).json({ message: "Student not found" });
  res.json({ message: "Student deleted", student });
});

// Express 5 sends errors from the async routes here
app.use((err, req, res, next) => {
  if (err.name === "ValidationError" || err.name === "CastError" || err.status === 400) {
    return res.status(400).json({ message: err.message });
  }
  console.error(err);
  res.status(500).json({ message: "Server error" });
});

const PORT = process.env.PORT || 5000;
mongoose
  .connect("mongodb://127.0.0.1:27017/studentDB")
  .then(() => {
    console.log("MongoDB connected");
    app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}/students`));
  })
  .catch((err) => {
    console.error("MongoDB connection failed:", err.message);
    process.exit(1);
  });
