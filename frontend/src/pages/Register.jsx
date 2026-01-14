import React, { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

const API_URL = "http://localhost:8080/api/auth/register";

// ✅ Validation Schema (Real-world)
const validationSchema = Yup.object({
  name: Yup.string()
    .min(3, "Name must be at least 3 characters")
    .required("Name is required"),

  email: Yup.string()
    .email("Invalid email format")
    .required("Email is required"),

  mobile: Yup.string()
    .matches(/^[6-9][0-9]{9}$/, "Mobile must start with 6-9 and be 10 digits")
    .required("Mobile number is required"),

  password: Yup.string()
    .matches(
      /^(?=.*[A-Z])(?=.*\d).{8,}$/,
      "Password must be 8+ chars, 1 uppercase & 1 number"
    )
    .required("Password is required"),

  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "Passwords do not match")
    .required("Confirm Password is required"),
});

const Register = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleRegister = async (values, { setSubmitting, resetForm }) => {
    try {
      await axios.post(API_URL, {
        name: values.name,
        email: values.email,
        phone: values.mobile,
        password: values.password,
      });

      toast.success("Registration successful. Please login.");
      resetForm();
      navigate("/login");
    } catch (error) {
      toast.error(error.response?.data || "Registration failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 to-slate-900 px-4">
      <div className="w-full max-w-md bg-slate-900 p-8 rounded-xl shadow-xl border border-slate-800 text-white">
        <h2 className="text-2xl font-semibold text-center mb-6 text-slate-100">
          Create your account
        </h2>

        <Formik
          initialValues={{
            name: "",
            email: "",
            mobile: "",
            password: "",
            confirmPassword: "",
          }}
          validationSchema={validationSchema}
          onSubmit={handleRegister}
        >
          {({ isSubmitting }) => (
            <Form>
              {/* Name */}
              <div className="mb-4">
                <Field
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  className="w-full p-3 rounded-md bg-slate-800 text-white
focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <ErrorMessage
                  name="name"
                  component="p"
                  className="text-red-400 text-sm"
                />
              </div>

              {/* Email */}
              <div className="mb-4">
                <Field
                  type="email"
                  name="email"
                  placeholder="Email"
                  className="w-full p-3 rounded bg-slate-800 outline-none"
                />
                <ErrorMessage
                  name="email"
                  component="p"
                  className="text-red-400 text-sm"
                />
              </div>

              {/* Mobile */}
              <div className="mb-4">
                <Field
                  type="text"
                  name="mobile"
                  placeholder="Mobile Number"
                  className="w-full p-3 rounded bg-slate-800 outline-none"
                />
                <ErrorMessage
                  name="mobile"
                  component="p"
                  className="text-red-400 text-sm"
                />
              </div>

              {/* Password */}
              <div className="mb-4 relative">
                <Field
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Password"
                  className="w-full p-3 rounded bg-slate-800 outline-none"
                />
                <span
                  className="absolute right-3 top-3 cursor-pointer text-slate-400 hover:text-white"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <FaRegEye /> : <FaRegEyeSlash />}
                </span>
                <ErrorMessage
                  name="password"
                  component="p"
                  className="text-red-400 text-sm mt-1"
                />
              </div>

              {/* Confirm Password */}
              <div className="mb-4 relative">
                <Field
                  type={showConfirm ? "text" : "password"}
                  name="confirmPassword"
                  placeholder="Confirm Password"
                  className="w-full p-3 rounded bg-slate-800 outline-none"
                />
                <span
                  className="absolute right-3 top-3 cursor-pointer"
                  onClick={() => setShowConfirm(!showConfirm)}
                >
                  {showConfirm ? <FaRegEye /> : <FaRegEyeSlash />}
                </span>
                <ErrorMessage
                  name="confirmPassword"
                  component="p"
                  className="text-red-400 text-sm"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-blue-600 p-3 rounded-md font-medium
hover:bg-blue-700 transition disabled:opacity-60"
              >
                {isSubmitting ? "Registering..." : "Register"}
              </button>

              <p className="text-sm text-center mt-5 text-slate-400">
                Already have an account?{" "}
                <Link to="/login" className="text-blue-400">
                  Login
                </Link>
              </p>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default Register;
