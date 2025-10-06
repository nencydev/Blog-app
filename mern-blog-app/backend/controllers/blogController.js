import Blog from '../models/Blog.js';
import { validationResult } from 'express-validator';
import path from 'path';
import fs from 'fs';
import multer from 'multer';

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = "uploads/";
    if (!fs.existsSync(dir)) fs.mkdirSync(dir);
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});
export const upload = multer({ storage });

// Helper: return uploaded file URL
const getUploadedImageUrl = (req) => {
  if (req.file) {
    return `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;
  }
  return '';
};

// ✅ Create blog
export const createBlog = async (req, res) => {
  console.log("req.body:", req.body);
  console.log("req.file:", req.file);

  const { blog_title, blog_description, blog_status } = req.body;

  if (!blog_title || !blog_description) {
    return res.status(400).json({ message: "Title and description are required" });
  }

  const blog_image = req.file
    ? `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`
    : "";

  const blog = new Blog({
    blog_title,
    blog_description,
    blog_status: blog_status || "draft",
    blog_image,
    author: req.user._id,
  });

  await blog.save();
  res.status(201).json(blog);
};




// ✅ Update blog (only owner)
export const updateBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: "Blog not found" });

    if (blog.author.toString() !== req.user._id.toString())
      return res.status(403).json({ message: "Not authorized" });

    const { blog_title, blog_description, blog_status } = req.body;

    blog.blog_title = blog_title || blog.blog_title;
    blog.blog_description = blog_description || blog.blog_description;
    blog.blog_status = blog_status || blog.blog_status;

    if (req.file) {
      blog.blog_image = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;
    }

    await blog.save();
    res.json(blog);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};


// ✅ Get all blogs (public)
export const getAllBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find()
      .populate('author', 'name email')
      .sort({ createdAt: -1 });
    res.json(blogs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// ✅ Get blog by ID
export const getBlogById = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id).populate('author', 'name email');
    if (!blog) return res.status(404).json({ message: 'Blog not found' });
    res.json(blog);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// ✅ Get blogs for logged-in user
export const getUserBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find({ author: req.user._id })
      .populate('author', 'name email')
      .sort({ createdAt: -1 });
    res.json(blogs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};



// ✅ Delete blog (only owner)
// Delete blog (only owner)
export const deleteBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: 'Blog not found' });

    // Check owner
    if (blog.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this blog' });
    }

    // Use deleteOne instead of remove
    await blog.deleteOne();

    res.json({ message: 'Blog removed' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

