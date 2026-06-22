/*
=========================================
File Name: library.js
Purpose:
Insert and display books using
Library Management System.
=========================================
*/

const mongoose = require("mongoose");
const Library = require("./models/Library");

// Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/schoolDB")

.then(async () => {

    console.log("MongoDB Connected Successfully");

    // Insert Books
    await Library.insertMany([
        {
            bookTitle: "Atomic Habits",
            author: "James Clear",
            price: 499,
            quantity: 20,
            available: true
        },
        {
            bookTitle: "Rich Dad Poor Dad",
            author: "Robert Kiyosaki",
            price: 399,
            quantity: 15,
            available: true
        },
        {
            bookTitle: "The Alchemist",
            author: "Paulo Coelho",
            price: 299,
            quantity: 12,
            available: true
        },
        {
            bookTitle: "Wings of Fire",
            author: "A.P.J Abdul Kalam",
            price: 350,
            quantity: 10,
            available: true
        },
        {
            bookTitle: "Think and Grow Rich",
            author: "Napoleon Hill",
            price: 450,
            quantity: 18,
            available: true
        }
    ]);

    console.log("Books Inserted Successfully");

    // Display All Books
    const books = await Library.find();

    console.log("\nAll Books:\n");
    console.log(books);

    mongoose.connection.close();

})

.catch((err) => {
    console.log(err);
});
