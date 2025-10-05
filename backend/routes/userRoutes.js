import express from 'express';
import { getUserProfile, loginUser, registerUser } from '../controllers/userController.js';
import { protect } from '../middleware/authMiddleware.js';

const userRouter = express.Router();

// Public Routes
userRouter.post('/register', registerUser);  // POST /api/auth/register
userRouter.post('/login', loginUser);        // POST /api/auth/login

// Protected Route
userRouter.get('/profile', protect, getUserProfile);  // GET /api/auth/profile (Requires token)

export default userRouter;
