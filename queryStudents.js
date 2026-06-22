/*
=========================================
File Name: queryStudents.js
Purpose:
Perform different query operations
on student records.
=========================================
*/

const mongoose = require("mongoose");
const Student = require("./models/Student");

// Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/schoolDB")

.then(async () => {

    console.log("MongoDB Connected Successfully");

    // Students with Marks Greater Than 80
    const marksAbove80 = await Student.find({
        marks: { $gt: 80 }
    });

    console.log("\nStudents with Marks > 80\n");
    console.log(marksAbove80);

    // Students Enrolled in BCA
    const bcaStudents = await Student.find({
        course: "BCA"
    });

    console.log("\nBCA Students\n");
    console.log(bcaStudents);

    // Students Older Than 20
    const ageAbove20 = await Student.find({
        age: { $gt: 20 }
    });

    console.log("\nStudents Older Than 20\n");
    console.log(ageAbove20);

    // Students with Marks Between 60 and 90
    const marksRange = await Student.find({
        marks: {
            $gte: 60,
            $lte: 90
        }
    });

    console.log("\nStudents with Marks Between 60 and 90\n");
    console.log(marksRange);

    mongoose.connection.close();

})

.catch((err) => {
    console.log(err);
});
