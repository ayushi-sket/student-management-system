/*
=========================================
File Name: insertStudents.js
Purpose:
Insert 10 student records into the
students collection.
=========================================
*/

const mongoose = require("mongoose");
const Student = require("./models/Student");

// Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/schoolDB")

.then(async () => {

    console.log("MongoDB Connected Successfully");

    await Student.insertMany([
        {
            name: "Rahul Sharma",
            age: 21,
            course: "BCA",
            email: "rahul@gmail.com",
            marks: 85
        },
        {
            name: "Priya Singh",
            age: 22,
            course: "BTech",
            email: "priya@gmail.com",
            marks: 91
        },
        {
            name: "Aman Verma",
            age: 20,
            course: "BCA",
            email: "aman@gmail.com",
            marks: 78
        },
        {
            name: "Neha Gupta",
            age: 23,
            course: "BCom",
            email: "neha@gmail.com",
            marks: 88
        },
        {
            name: "Rohit Kumar",
            age: 24,
            course: "BCA",
            email: "rohit@gmail.com",
            marks: 65
        },
        {
            name: "Anjali Sharma",
            age: 19,
            course: "BBA",
            email: "anjali@gmail.com",
            marks: 72
        },
        {
            name: "Vikas Joshi",
            age: 22,
            course: "BTech",
            email: "vikas@gmail.com",
            marks: 95
        },
        {
            name: "Simran Kaur",
            age: 21,
            course: "BCA",
            email: "simran@gmail.com",
            marks: 81
        },
        {
            name: "Karan Mehta",
            age: 25,
            course: "MBA",
            email: "karan@gmail.com",
            marks: 69
        },
        {
            name: "Pooja Rawat",
            age: 22,
            course: "BTech",
            email: "pooja@gmail.com",
            marks: 90
        }
    ]);

    console.log("10 Students Inserted Successfully");

    mongoose.connection.close();

})

.catch((err) => {
    console.log(err);
});
