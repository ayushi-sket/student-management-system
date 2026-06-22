/*
=========================================
File Name: app.js
Purpose:
Connect Node.js application with MongoDB
database using Mongoose.
=========================================
*/

// Import Mongoose package
const mongoose = require("mongoose");

// Connect to MongoDB Database
mongoose.connect("mongodb://127.0.0.1:27017/schoolDB")

// Connection Successful
.then(() => {
    console.log("MongoDB Connected Successfully");
})

// Connection Failed
.catch((err) => {
    console.log("Connection Error:", err);
});

