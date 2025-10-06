import express from 'express';
import { body } from 'express-validator';
import { upload } from '../controllers/blogController.js';
import {
    createBlog,
    getAllBlogs,
    getBlogById,
    getUserBlogs,
    updateBlog,
    deleteBlog,
} from '../controllers/blogController.js';
import { protect } from '../middleware/authMiddleware.js';


const router = express.Router();


// Public - list all blogs
router.get('/', getAllBlogs);
// Public - single blog
router.get('/:id', getBlogById);


// Protected - create blog
router.post(
  '/',
  protect,
  upload.single('blog_image'),  // <-- ADD this
  [
    body('blog_title').notEmpty().withMessage('Title is required'),
    body('blog_description').notEmpty().withMessage('Description is required'),
    body('blog_status').optional().isIn(['draft', 'published']).withMessage('Invalid status'),
  ],
  createBlog
);


// Protected - get logged-in user's blogs
router.get('/user/me', protect, getUserBlogs);


// Protected - update blog
router.put(
  '/:id',
  protect,
  upload.single('blog_image'), // <-- ADD this
  [
    body('blog_title').optional().notEmpty().withMessage('Title cannot be empty'),
    body('blog_description').optional().notEmpty().withMessage('Description cannot be empty'),
  ],
  updateBlog
);


// Protected - delete blog
router.delete('/:id', protect, deleteBlog);


export default router;