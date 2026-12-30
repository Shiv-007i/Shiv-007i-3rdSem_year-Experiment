// Experiment 8: insert 5 students, find age > 20, update with $set, delete one
// Run with: mongosh exp8_crud.mongosh.js
use("studentDB");

// Clear only this script's own records, so it can be run again
db.students.deleteMany({ rollNo: { $in: [201, 202, 203, 204, 205] } });

// 1. Insert 5 student records
const inserted = db.students.insertMany([
  { rollNo: 201, name: "Riya Sharma", branch: "CSE-DS", semester: 3, age: 19 },
  { rollNo: 202, name: "Aman Verma", branch: "IT", semester: 5, age: 21 },
  { rollNo: 203, name: "Neha Gupta", branch: "CSE", semester: 7, age: 22 },
  { rollNo: 204, name: "Karan Singh", branch: "ECE", semester: 3, age: 20 },
  { rollNo: 205, name: "Pooja Mehta", branch: "CSE", semester: 7, age: 23 },
]);
print("1. Inserted:", Object.keys(inserted.insertedIds).length);

// 2. Find all students older than 20
print("2. Older than 20:");
db.students.find({ age: { $gt: 20 } }, { _id: 0, rollNo: 1, name: 1, age: 1 })
  .forEach((s) => print("  ", s.rollNo, s.name, s.age));

// 3. Update a student's age using $set
const updated = db.students.updateOne({ rollNo: 201 }, { $set: { age: 21 } });
print("3. Updated:", updated.modifiedCount, "-> new age", db.students.findOne({ rollNo: 201 }).age);

// 4. Delete one student
print("4. Deleted:", db.students.deleteOne({ rollNo: 204 }).deletedCount);

print("Final list:");
db.students.find().forEach((s) => print("  ", s.rollNo, s.name, s.age));
