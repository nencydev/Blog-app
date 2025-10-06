import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import BlogList from "./pages/BlogList";
import AddBlog from "./pages/AddBlog";
import EditBlog from "./pages/EditBlog";
import { useSelector } from "react-redux";

function RequireAuth({ children }) {
  const { token } = useSelector((s) => s.auth);
  return token ? children : <Navigate to="/login" />;
}

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        <Navbar />
        <Routes>
          <Route path="/" element={<Navigate to="/blogs" />} />
          <Route path="/blogs" element={<BlogList />} />
          <Route path="/blogs/:id" element={<div className="container mx-auto p-4">Single Blog page placeholder</div>} />
          <Route path="/add" element={<RequireAuth><AddBlog /></RequireAuth>} />
          <Route path="/edit/:id" element={<RequireAuth><EditBlog /></RequireAuth>} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="*" element={<div className="container mx-auto p-4">404 Not Found</div>} />
        </Routes>
      </div>
    </Router>
  );
}
