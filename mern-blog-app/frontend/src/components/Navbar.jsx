import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { logout } from "../redux/authSlice";

export default function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, isLoggedIn } = useSelector((s) => s.auth);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold">MyBlogApp</Link>

        <div className="flex items-center space-x-4">
          <Link to="/blogs" className="hover:underline">Blogs</Link>

          {isLoggedIn ? (
            <>
              <Link to="/add" className="bg-indigo-600 text-white px-3 py-1 rounded">Add Blog</Link>
              <span className="px-2 py-1 border rounded text-sm">{user?.name || "U"}</span>
              <button onClick={handleLogout} className="text-sm text-red-500">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="px-3 py-1 border rounded">Login</Link>
              <Link to="/signup" className="px-3 py-1 bg-indigo-600 text-white rounded">Signup</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
