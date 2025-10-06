import React from "react";
import { Link } from "react-router-dom";

export default function BlogCard({ blog, onDelete, currentUserId }) {
    console.log("🚀 ~ BlogCard ~ blog:", blog);

    // Helper to extract direct image URL from Google imgres
    const getDirectUrl = (url) => {
        try {
            const parsed = new URL(url);
            const imgUrl = parsed.searchParams.get("imgurl");
            return imgUrl || url;
        } catch {
            return url;
        }
    };

    return (
        <div className="border rounded-lg overflow-hidden shadow-sm bg-white">
            <img
                src={getDirectUrl(blog.blog_image) || "/fallback-image.jpg"}
                alt={blog.blog_title}
                className="w-full h-48 object-cover"
                onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "/fallback-image.jpg";
                }}
            />

            <div className="p-4">
                <h3 className="text-lg font-semibold">{blog.blog_title}</h3>
                <p className="text-sm text-gray-600 mt-2 line-clamp-3">
                    {blog.blog_description}
                </p>

                <div className="mt-3 flex items-center justify-between">
                    <div className="text-xs text-gray-500">
                        By: {blog.author?.name || "Unknown"} • {blog.blog_status}
                    </div>

                    <div className="flex items-center gap-2">
                        <Link to={`/blogs/${blog._id}`} className="text-indigo-600 text-sm">
                            View
                        </Link>
                        {currentUserId === blog.author?._id && (
                            <>
                                <Link
                                    to={`/edit/${blog._id}`}
                                    className="text-green-600 text-sm"
                                >
                                    Edit
                                </Link>
                                <button
                                    onClick={() => onDelete(blog._id)}
                                    className="text-red-600 text-sm"
                                >
                                    Delete
                                </button>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
