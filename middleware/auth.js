const jwt = require('jsonwebtoken');
const User = require('../models/User');

// This middleware checks if the user sent a valid token.
// If yes, it attaches the user's info to req.user and lets the request continue.
// If no, it blocks the request with a 401 error.
const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    // Token must be sent like this: Authorization: Bearer <token>
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'No token provided, access denied' });
    }

    const token = authHeader.split(' ')[1];

    // Verify the token using our secret key
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Find the user in the database and attach to req
    const user = await User.findById(decoded.id);
    if (!user) {
      return res.status(401).json({ message: 'User not found' });
    }

    req.user = user;
    next(); // move on to the next function (the actual route handler)
  } catch (error) {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
};

module.exports = { protect };
