// src/middlewares/role.middleware.js
// Role-based authorization middleware.
// Example: router.get("/admin", auth, requireRole("admin"), ...)

function requireRole(...allowedRoles) {
  return function (req, res, next) {
    // authMiddleware must run before this so req.user exists
    if (!req.user) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ success: false, message: "Forbidden: insufficient role" });
    }

    next();
  };
}

module.exports = requireRole;
