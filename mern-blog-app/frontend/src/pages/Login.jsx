import React from "react";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import FormInput from "../components/FormInput";
import { useDispatch } from "react-redux";
import { loginUser } from "../redux/authSlice";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-md bg-white rounded shadow p-6">
        <h2 className="text-2xl font-semibold mb-4">Login</h2>

        <Formik
          initialValues={{ email: "", password: "" }}
          validationSchema={Yup.object({
            email: Yup.string().email("Invalid email").required("Required"),
            password: Yup.string().min(6, "Minimum 6 characters").required("Required"),
          })}
          onSubmit={async (values, { setSubmitting, setErrors }) => {
            try {
              const res = await dispatch(loginUser(values)).unwrap();
              // loginUser handles token storage in slice - we also navigate
              navigate("/blogs");
            } catch (err) {
              setErrors({ submit: err.message || "Login failed" });
            } finally {
              setSubmitting(false);
            }
          }}
        >
          {({ values, errors, touched, handleChange, isSubmitting }) => (
            <Form>
              
              <FormInput
                label="Email"
                name="email"
                type="email"
                value={values.email}
                onChange={handleChange}
                error={errors.email}
                touched={touched.email}
              />
             
              <FormInput
                label="Password"
                name="password"
                type="password"
                value={values.password}
                onChange={handleChange}
                error={errors.password}
                touched={touched.password}
              />

              {errors.submit && <div className="text-red-500 text-sm mb-2">{errors.submit}</div>}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-2 bg-indigo-600 text-white rounded"
              >
                {isSubmitting ? "Logging in..." : "Login"}
              </button>

              <div className="text-sm text-center mt-3">
                Don't have an account? <Link to="/signup" className="text-indigo-600">Signup</Link>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
}
