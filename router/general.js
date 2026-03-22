const express = require('express');
const axios = require('axios');

const books = require('../booksdb');

const public_users = express.Router();

public_users.get('/', (_req, res) => {
  res.json({ message: 'Welcome to the Online Bookstore API' });
});

public_users.get('/books', (_req, res) => {
  return res.status(200).json(books);
});

public_users.get('/books/isbn/:isbn', (req, res) => {
  const { isbn } = req.params;
  const book = books[isbn];

  if (!book) {
    return res.status(404).json({ message: 'Book not found for provided ISBN' });
  }

  return res.status(200).json({ isbn, ...book });
});

public_users.get('/books/author/:author', (req, res) => {
  const { author } = req.params;
  const matchedBooks = Object.entries(books)
    .filter(([, book]) => book.author.toLowerCase() === author.toLowerCase())
    .map(([isbn, book]) => ({ isbn, ...book }));

  if (matchedBooks.length === 0) {
    return res.status(404).json({ message: 'No books found for provided author' });
  }

  return res.status(200).json(matchedBooks);
});

public_users.get('/books/title/:title', (req, res) => {
  const { title } = req.params;
  const matchedBooks = Object.entries(books)
    .filter(([, book]) => book.title.toLowerCase() === title.toLowerCase())
    .map(([isbn, book]) => ({ isbn, ...book }));

  if (matchedBooks.length === 0) {
    return res.status(404).json({ message: 'No books found for provided title' });
  }

  return res.status(200).json(matchedBooks);
});

public_users.get('/review/:isbn', (req, res) => {
  const { isbn } = req.params;
  const book = books[isbn];

  if (!book) {
    return res.status(404).json({ message: 'Book not found for provided ISBN' });
  }

  return res.status(200).json(book.reviews);
});

const BASE_URL = 'http://localhost:5000';

const getAllBooks = () => {
  return new Promise((resolve, reject) => {
    axios
      .get(`${BASE_URL}/books`)
      .then((response) => resolve(response.data))
      .catch((error) => reject(error));
  });
};

const getBookByISBN = (isbn) => {
  return new Promise((resolve, reject) => {
    axios
      .get(`${BASE_URL}/books/isbn/${isbn}`)
      .then((response) => resolve(response.data))
      .catch((error) => reject(error));
  });
};

const getBookByAuthor = async (author) => {
  const response = await axios.get(`${BASE_URL}/books/author/${encodeURIComponent(author)}`);
  return response.data;
};

const getBookByTitle = async (title) => {
  const response = await axios.get(`${BASE_URL}/books/title/${encodeURIComponent(title)}`);
  return response.data;
};

module.exports.general = public_users;
module.exports.bookApiHelpers = {
  getAllBooks,
  getBookByISBN,
  getBookByAuthor,
  getBookByTitle,
};
