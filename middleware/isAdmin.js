// This middleware must run AFTER "protect", because it needs req.user to already exist.
// It simply checks if the logged-in user's role is "admin".
const isAdmin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(403).json({ message: 'Access denied. Admins only.' });
  }
};

module.exports = { isAdmin };
