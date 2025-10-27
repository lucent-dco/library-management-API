const mongoose = require("mongoose");
// const { type } = require('os');
// const { title } = require('process');

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    unique: true,
    trim: true,
    required: [true, "title is a required field."],
  },
  author: {
    type: [String],
    required: [true, "author is a required field."],
  },
  isbn: {
    type: Number,
    required: [true, "ISBN is a required field."],
  },
  publishedDate: {
    type: String,
    required: [true, "published date is a required field."],
  },
  price: {
    type: Number,
    required: [true, "price is a required field."],
  },
  ratings: {
    type: Number,
  },
});

const Book = mongoose.model("Book", bookSchema);
module.exports = Book;
