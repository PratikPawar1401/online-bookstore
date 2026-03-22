const express = require('express');
const jwt = require('jsonwebtoken');

const books = require('../booksdb');
const { addUser, authenticatedUser } = require('../utils/users');
const { authenticateToken, JWT_SECRET } = require('../middleware/auth');

const regd_users = express.Router();

regd_users.post('/register', (req, res) => {
  const { username, password } = req.body;
  const result = addUser(username, password);

  if (!result.ok) {
    return res.status(400).json({ message: result.message });
  }

  return res.status(201).json({ message: result.message });
});

regd_users.post('/login', (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password are required' });
  }

  if (!authenticatedUser(username, password)) {
    return res.status(401).json({ message: 'Invalid login credentials' });
  }

  const accessToken = jwt.sign({ username }, JWT_SECRET, { expiresIn: '1h' });
  req.session.authorization = { accessToken, username };

  return res.status(200).json({
    message: 'User successfully logged in',
    accessToken,
  });
});

regd_users.put('/auth/review/:isbn', authenticateToken, (req, res) => {
  const { isbn } = req.params;
  const { review } = req.body;

  if (!review) {
    return res.status(400).json({ message: 'Review text is required' });
  }

  const book = books[isbn];
  if (!book) {
    return res.status(404).json({ message: 'Book not found for provided ISBN' });
  }

  const username = req.user.username;
  book.reviews[username] = review;

  return res.status(200).json({
    message: 'Review added/updated successfully',
    reviews: book.reviews,
  });
});

regd_users.delete('/auth/review/:isbn', authenticateToken, (req, res) => {
  const { isbn } = req.params;
  const book = books[isbn];

  if (!book) {
    return res.status(404).json({ message: 'Book not found for provided ISBN' });
  }

  const username = req.user.username;
  if (!Object.prototype.hasOwnProperty.call(book.reviews, username)) {
    return res.status(404).json({ message: 'No review found for logged-in user on this book' });
  }

  delete book.reviews[username];

  return res.status(200).json({
    message: 'Review deleted successfully',
    reviews: book.reviews,
  });
});

module.exports.authenticated = regd_users;
