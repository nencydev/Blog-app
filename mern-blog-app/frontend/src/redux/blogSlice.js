import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "../api/axios";

/*
 Expected backend endpoints:
 GET    /blogs            -> returns [blogs] (optionally all blogs)
 GET    /blogs/:id        -> returns single blog
 POST   /blogs            -> create blog { blog_title, blog_image, blog_description, blog_status }
 PUT    /blogs/:id        -> update blog
 DELETE /blogs/:id        -> delete blog

 - Each blog should contain: _id, blog_title, blog_image, blog_description, blog_status, author (user id), authorName
 - Protected routes require Authorization: Bearer <token>
 - Backend should only allow editing/deleting when req.user.id === blog.author
*/

export const fetchBlogs = createAsyncThunk("blog/fetchAll", async (_, { rejectWithValue }) => {
  try {
    const res = await axios.get("/blogs");
    return res.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || err.message);
  }
});

export const fetchSingleBlog = createAsyncThunk("blog/fetchSingle", async (id, { rejectWithValue }) => {
  try {
    const res = await axios.get(`/blogs/${id}`);
    return res.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || err.message);
  }
});

export const createBlog = createAsyncThunk(
  "blog/create",
  async (formData, { rejectWithValue }) => {
    if (!formData) return rejectWithValue("No data provided");
    try {
      const res = await axios.post("/blogs", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);




// redux/blogSlice.js
export const updateBlog = createAsyncThunk(
  "blog/update",
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const formData = new FormData();
      if (data.blog_title) formData.append("blog_title", data.blog_title);
      if (data.blog_description) formData.append("blog_description", data.blog_description);
      if (data.blog_status) formData.append("blog_status", data.blog_status);
      if (data.blog_image instanceof File) formData.append("blog_image", data.blog_image);

      const res = await axios.put(`/blogs/${id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);


export const deleteBlog = createAsyncThunk("blog/delete", async (id, { rejectWithValue }) => {
  try {
    const res = await axios.delete(`/blogs/${id}`);
    return { id };
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || err.message);
  }
});

const initialState = {
  blogs: [],
  currentBlog: null,
  loading: false,
  error: null,
};

const slice = createSlice({
  name: "blog",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchBlogs.pending, (s) => { s.loading = true; s.error = null; })
      .addCase(fetchBlogs.fulfilled, (s, a) => { s.loading = false; s.blogs = a.payload; })
      .addCase(fetchBlogs.rejected, (s, a) => { s.loading = false; s.error = a.payload; })

      .addCase(fetchSingleBlog.pending, (s) => { s.loading = true; s.currentBlog = null; })
      .addCase(fetchSingleBlog.fulfilled, (s, a) => { s.loading = false; s.currentBlog = a.payload; })
      .addCase(fetchSingleBlog.rejected, (s, a) => { s.loading = false; s.error = a.payload; })

      .addCase(createBlog.pending, (s) => { s.loading = true; })
      .addCase(createBlog.fulfilled, (s, a) => { s.loading = false; s.blogs.unshift(a.payload); })
      .addCase(createBlog.rejected, (s, a) => { s.loading = false; s.error = a.payload; })

      .addCase(updateBlog.pending, (s) => { s.loading = true; })
      .addCase(updateBlog.fulfilled, (s, a) => {
        s.loading = false;
        s.blogs = s.blogs.map((b) => (b._id === a.payload._id ? a.payload : b));
      })
      .addCase(updateBlog.rejected, (s, a) => { s.loading = false; s.error = a.payload; })

      .addCase(deleteBlog.pending, (s) => { s.loading = true; })
      .addCase(deleteBlog.fulfilled, (s, a) => {
        s.loading = false;
        s.blogs = s.blogs.filter((b) => b._id !== a.payload.id);
      })
      .addCase(deleteBlog.rejected, (s, a) => { s.loading = false; s.error = a.payload; });
  },
});

export default slice.reducer;
