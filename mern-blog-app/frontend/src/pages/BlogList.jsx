// BlogList.jsx
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchBlogs, deleteBlog } from "../redux/blogSlice";
import BlogCard from "../components/BlogCard";

export default function BlogList() {
  const dispatch = useDispatch();
  const { blogs, loading } = useSelector((s) => s.blog);
  const { user } = useSelector((s) => s.auth);

  useEffect(() => {
    dispatch(fetchBlogs());
  }, [dispatch]);

  const handleDelete = (id) => {
    if (window.confirm("Delete this blog?")) {
      dispatch(deleteBlog(id));
    }
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-semibold mb-4">All Blogs</h1>

      {loading && <div>Loading...</div>}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {blogs.length === 0 && !loading && <div>No blogs yet.</div>}
        {blogs.map((b) => (
          <BlogCard key={b._id} blog={b} onDelete={handleDelete} currentUserId={user?._id} />
        ))}
      </div>
    </div>
  );
}
