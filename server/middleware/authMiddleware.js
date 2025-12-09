const jwt = require('jsonwebtoken');

// 1. Verify Token (Is the user logged in?)
const authMiddleware = (req, res, next) => {
  const token = req.header('x-auth-token');

  if (!token) {
    return res.status(401).json({ msg: 'No token, authorization denied' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // Add the user info to the request
    next();
  } catch (err) {
    res.status(401).json({ msg: 'Token is not valid' });
  }
};

// 2. Role Check: Resident Only
const residentOnly = (req, res, next) => {
  if (req.user.role !== 'resident') {
    return res.status(403).json({ msg: 'Access denied: Residents only' });
  }
  next();
};

// 3. Role Check: Guard Only
const guardOnly = (req, res, next) => {
  if (req.user.role !== 'guard') {
    return res.status(403).json({ msg: 'Access denied: Guards only' });
  }
  next();
};

module.exports = { authMiddleware, residentOnly, guardOnly };