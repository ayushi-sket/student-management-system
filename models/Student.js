/*
=========================================
File Name: Student.js
Purpose:
Create Student Schema and Student Model
for storing student records in MongoDB.
=========================================
*/

// Import Mongoose
const mongoose = require("mongoose");

// Create Student Schema
const studentSchema = new mongoose.Schema({

    // Student Name (Required)
    name: {
        type: String,
        required: true
    },

    // Student Age
    age: {
        type: Number
    },

    // Student Course
    course: {
        type: String
    },

    // Student Email (Required)
    email: {
        type: String,
        required: true
    },

    // Student Marks (Default value = 0)
    marks: {
        type: Number,
        default: 0
    }

});

// Create Student Model
const Student = mongoose.model("Student", studentSchema);

// Export Model
module.exports = Student;
