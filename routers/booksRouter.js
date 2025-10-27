const express = require('express');
const booksController = require('../controllers/booksController.js');
const router = express.Router();

router
  .route('/')
  .get(booksController.getAllBooks)
  .post(booksController.createBook);

router
  .route('/:id')
  .get(booksController.getBook)
  .patch(booksController.updateBook)
  .delete(booksController.deleteBook);

module.exports = router;
