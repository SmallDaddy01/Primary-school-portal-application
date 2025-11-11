const jwt = require('jsonwebtoken');
const User = require('../models/userModel');

// Protect Middleware (for general access)
const protect = async (req, res, next) => {
  try {
    // Get token from cookies (for authentication)
    const token = req.cookies.accessToken;
    if (!token) {
      return res.status(401).json({ error: 'Not authorized, no token provided' });
    }

    // Verify the token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    // Attach user to the request, excluding password
    req.user = await User.findById(decoded.id).select('-password');
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Not authorized, token failed' });
  }
};

// Admin Protect Middleware (for admin-only access)
const adminProtect = async (req, res, next) => {
  try {
    // Get token from cookies (same as general protect)
    const token = req.cookies.accessToken;
    if (!token) {
      return res.status(401).json({ error: 'Not authorized, no token provided' });
    }

    // Verify the token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Fetch the user associated with the token
    const user = await User.findById(decoded.id);

    // Check if the user exists and is an admin
    if (!user || !user.isAdmin) {
      return res.status(403).json({ error: 'Access denied. Admins only' });
    }

    // Attach user to the request object
    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Unauthorized. Invalid token' });
  }
};

module.exports = { protect, adminProtect };
