/**
 * Role-Based Access Control (RBAC) Middleware
 * Restricts route access based on user role or resource ownership
 */

const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'User authentication required for role verification.',
      });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `User role '${req.user.role}' is not authorized to perform this action. Required role: [${roles.join(', ')}]`,
      });
    }

    next();
  };
};

module.exports = { authorizeRoles };
