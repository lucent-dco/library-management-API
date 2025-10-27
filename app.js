const express = require('express');
const morgan = require('morgan');
const booksRouter = require('./routers/booksRouter.js');
const qs = require('qs');
const app = express();

// Tell Express to use 'qs' for parsing query strings
app.set('query parser', (str) => qs.parse(str, { allowDots: true }));
app.use(express.json());
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

app.use('/api/v1/books', booksRouter);
module.exports = app;
