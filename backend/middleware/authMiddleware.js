import User from '../models/userModel.js';
import jwt from 'jsonwebtoken';

export const protect = async (req, res, next) => {
  let token;

  // Check if the Authorization header is present and starts with Bearer
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      // Extract token from header
      token = req.headers.authorization.split(" ")[1];

      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Attach the user to the request, excluding the password
      req.user = await User.findById(decoded.id).select("-password");

      if (!req.user) {
        return res.status(401).json({ message: "User not found" });
      }

      // Continue to the next middleware or route
      next();
    } catch (error) {
      return res.status(401).json({
        message: "Token failed or expired",
        error: error.message,
      });
    }
  } else {
    // No token provided
    res.status(401).json({ message: "Not authorized, token missing" });
  }
};
