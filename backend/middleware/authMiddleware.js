const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  try {
    // Authorization header se token lo
    const token = req.header("Authorization");

    // Token nahi mila
    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Access Denied. Please Login First.",
      });
    }

    // Token verify karo
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // User details request me store karo
    req.user = decoded;

    // Next controller par jao
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or Expired Token",
    });
  }
};

module.exports = authMiddleware;