// Experiment 7: create database studentDB with a collection students
// Run with: mongosh exp7_create_db.mongosh.js

// 1. Switch to (or create) the database
use("studentDB");

// 2. Create the collection
db.createCollection("students");

// 3. Insert a sample document (remove the old copy first, so it can be run again)
db.students.deleteMany({ rollNo: 101 });
print("Inserted:", db.students.insertOne({
  rollNo: 101,
  name: "Shivendra",
  branch: "CSE",
  semester: 3,
  age: 20,
}).insertedId);

// 4. Show all collections
print("Collections:", db.getCollectionNames());

// 5. Verify the document
printjson(db.students.find({ rollNo: 101 }).toArray());
