/*
=========================================
File Name: readStudents.js
Purpose:
Fetch all students and fetch one student
using email.
=========================================
*/

const mongoose = require("mongoose");
const Student = require("./models/Student");

// Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/schoolDB")

.then(async () => {

    console.log("MongoDB Connected Successfully");

    // Fetch All Students
    const students = await Student.find();

    console.log("\nAll Students:\n");
    console.log(students);

    // Fetch One Student using Email
    const student = await Student.findOne({
        email: "rahul@gmail.com"
    });

    console.log("\nStudent Found:\n");
    console.log(student);

    mongoose.connection.close();

})

.catch((err) => {
    console.log(err);
});
