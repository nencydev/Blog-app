import React from "react";

export default function FormInput({ label, error, touched, ...props }) {
  return (
    <div className="mb-4">
      {label && <label className="block text-sm font-medium mb-1">{label}</label>}
      <input
        {...props}
        className={`w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-indigo-200 ${
          error && touched ? "border-red-500" : "border-gray-300"
        }`}
      />
      {error && touched && <div className="text-xs text-red-500 mt-1">{error}</div>}
    </div>
  );
}
