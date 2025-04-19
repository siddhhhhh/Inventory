const jwt = require("jsonwebtoken")
const { User } = require("../models")
const jwtConfig = require("../config/jwt")

// Middleware to verify JWT token
const protect = async (req, res, next) => {
  let token

  // Check if token exists in headers
  if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
    try {
      // Get token from header
      token = req.headers.authorization.split(" ")[1]

      // Verify token
      const decoded = jwt.verify(token, jwtConfig.secret)

      // Get user from token
      req.user = await User.findByPk(decoded.id, {
        attributes: { exclude: ["password"] },
      })

      next()
    } catch (error) {
      console.error(error)
      res.status(401).json({
        success: false,
        message: "Not authorized, token failed",
      })
    }
  }

  if (!token) {
    res.status(401).json({
      success: false,
      message: "Not authorized, no token",
    })
  }
}

module.exports = { protect }
