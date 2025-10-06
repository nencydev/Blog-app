import React, { useState } from "react";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import FormInput from "../components/FormInput";
import { useDispatch } from "react-redux";
import { createBlog } from "../redux/blogSlice";
import { useNavigate } from "react-router-dom";

const BlogSchema = Yup.object().shape({
    blog_title: Yup.string().required("Title required"),
    blog_description: Yup.string().required("Description required"),
    blog_status: Yup.string().oneOf(["draft", "published"]).required("Status required"),
});

export default function AddBlog() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [file, setFile] = useState(null); // store selected file

    return (
        <div className="container mx-auto p-4">
            <div className="max-w-2xl mx-auto bg-white p-6 rounded shadow">
                <h2 className="text-xl font-semibold mb-4">Add New Blog</h2>

                <Formik
                    initialValues={{
                        blog_title: "",
                        blog_description: "",
                        blog_status: "draft",
                    }}
                    validationSchema={BlogSchema}
                    onSubmit={async (values, { setSubmitting, setErrors }) => {
                        try {
                            const formData = new FormData();
                            formData.append("blog_title", values.blog_title);
                            formData.append("blog_description", values.blog_description);
                            formData.append("blog_status", values.blog_status || "draft");
                            if (file) formData.append("blog_image", file); // attach image

                            await dispatch(createBlog(formData)).unwrap();
                            navigate("/blogs");
                        } catch (err) {
                            setErrors({ submit: err.message || "Create failed" });
                        } finally {
                            setSubmitting(false);
                        }
                    }}

                >
                    {({ values, errors, touched, handleChange, isSubmitting }) => (
                        <Form>
                            <FormInput
                                label="Title"
                                name="blog_title"
                                value={values.blog_title}
                                onChange={handleChange}
                                error={errors.blog_title}
                                touched={touched.blog_title}
                            />

                            <div className="mb-4">
                                <label className="block text-sm font-medium mb-1">Blog Image</label>
                                <input
                                    type="file"
                                    name="blog_image"
                                    accept="image/*"
                                    onChange={(e) => setFile(e.target.files[0])}
                                    className="w-full border rounded px-3 py-2"
                                />
                            </div>

                            <div className="mb-4">
                                <label className="block text-sm font-medium mb-1">Description</label>
                                <Field
                                    as="textarea"
                                    name="blog_description"
                                    value={values.blog_description}
                                    onChange={handleChange}
                                    rows="6"
                                    className={`w-full px-3 py-2 border rounded focus:outline-none ${errors.blog_description && touched.blog_description ? "border-red-500" : "border-gray-300"
                                        }`}
                                />
                                {errors.blog_description && touched.blog_description && (
                                    <div className="text-xs text-red-500 mt-1">{errors.blog_description}</div>
                                )}
                            </div>

                            <div className="mb-4">
                                <label className="block text-sm font-medium mb-1">Status</label>
                                <select
                                    name="blog_status"
                                    value={values.blog_status}
                                    onChange={handleChange}
                                    className="w-full px-3 py-2 border rounded"
                                >
                                    <option value="draft">Draft</option>
                                    <option value="published">Published</option>
                                </select>
                            </div>

                            {errors.submit && <div className="text-red-500 text-sm mb-2">{errors.submit}</div>}

                            <button type="submit" disabled={isSubmitting} className="py-2 px-4 bg-indigo-600 text-white rounded">
                                {isSubmitting ? "Adding..." : "Add Blog"}
                            </button>
                        </Form>
                    )}
                </Formik>
            </div>
        </div>
    );
}
