/*
=========================================
File Name: Library.js
Purpose:
Create Library Schema and Model
for Library Management System.
=========================================
*/

const mongoose = require("mongoose");

// Create Library Schema
const librarySchema = new mongoose.Schema({

    // Book Title
    bookTitle: {
        type: String,
        required: true
    },

    // Author Name
    author: {
        type: String,
        required: true
    },

    // Book Price
    price: {
        type: Number
    },

    // Number of Books Available
    quantity: {
        type: Number
    },

    // Book Availability
    available: {
        type: Boolean
    }

});

// Create Model
const Library = mongoose.model("Library", librarySchema);

// Export Model
module.exports = Library;
