import React, { useEffect, useState } from "react";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import FormInput from "../components/FormInput";
import { useDispatch, useSelector } from "react-redux";
import { fetchSingleBlog, updateBlog } from "../redux/blogSlice";
import { useNavigate, useParams } from "react-router-dom";

const BlogSchema = Yup.object().shape({
  blog_title: Yup.string().required("Title required"),
  blog_description: Yup.string().required("Description required"),
  blog_status: Yup.string().oneOf(["draft", "published"]).required("Status required"),
});

export default function EditBlog() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { currentBlog, loading } = useSelector((state) => state.blog);

  const [file, setFile] = useState(null); // new image
  const [preview, setPreview] = useState(""); // preview image

  useEffect(() => {
    dispatch(fetchSingleBlog(id));
  }, [dispatch, id]);

  useEffect(() => {
    if (currentBlog) {
      setPreview(currentBlog.blog_image || "");
    }
  }, [currentBlog]);

  if (loading || !currentBlog) return <div>Loading...</div>;

  return (
    <div className="container mx-auto p-4">
      <div className="max-w-2xl mx-auto bg-white p-6 rounded shadow">
        <h2 className="text-xl font-semibold mb-4">Edit Blog</h2>

        <Formik
          enableReinitialize
          initialValues={{
            blog_title: currentBlog.blog_title,
            blog_description: currentBlog.blog_description,
            blog_status: currentBlog.blog_status || "draft",
          }}
          validationSchema={BlogSchema}
          onSubmit={async (values, { setSubmitting, setErrors }) => {
            try {
              const data = new FormData();
              data.append("blog_title", values.blog_title);
              data.append("blog_description", values.blog_description);
              data.append("blog_status", values.blog_status);
              if (file) data.append("blog_image", file);

              await dispatch(updateBlog({ id, data })).unwrap();
              navigate("/blogs");
            } catch (err) {
              setErrors({ submit: err.message || "Update failed" });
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
                {preview && (
                  <img
                    src={preview}
                    alt="Preview"
                    className="mb-2 w-full h-48 object-cover rounded"
                  />
                )}
                <input
                  type="file"
                  name="blog_image"
                  accept="image/*"
                  onChange={(e) => {
                    const selectedFile = e.target.files[0];
                    setFile(selectedFile);
                    setPreview(URL.createObjectURL(selectedFile));
                  }}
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
                  className={`w-full px-3 py-2 border rounded focus:outline-none ${
                    errors.blog_description && touched.blog_description ? "border-red-500" : "border-gray-300"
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

              <button type="submit" disabled={isSubmitting} className="py-2 px-4 bg-green-600 text-white rounded">
                {isSubmitting ? "Updating..." : "Update Blog"}
              </button>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
}
