import express from 'express';
import { body } from 'express-validator';
import { register, login, getMe } from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';


const router = express.Router();


// @route POST /api/auth/register
router.post(
    '/register',
    [
        body('name').notEmpty().withMessage('Name is required'),
        body('email').isEmail().withMessage('Valid email is required'),
        body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
    ],
    register
);


// @route POST /api/auth/login
router.post(
    '/login',
    [body('email').isEmail().withMessage('Valid email is required'), 
        body('password').exists().withMessage('Password is required')],
    login
);


// @route GET /api/auth/me
router.get('/me', protect, getMe);


export default router;