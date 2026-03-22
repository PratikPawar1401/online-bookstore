const jwt = require('jsonwebtoken');

const JWT_SECRET = 'bookstore_jwt_secret';

const authenticateToken = (req, res, next) => {
  const sessionToken = req.session?.authorization?.accessToken;
  const bearerHeader = req.headers.authorization;
  const bearerToken = bearerHeader && bearerHeader.startsWith('Bearer ')
    ? bearerHeader.substring(7)
    : null;

  const token = sessionToken || bearerToken;

  if (!token) {
    return res.status(401).json({ message: 'Authentication token missing' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    return next();
  } catch (error) {
    return res.status(403).json({ message: 'Invalid or expired token' });
  }
};

module.exports = {
  authenticateToken,
  JWT_SECRET,
};
