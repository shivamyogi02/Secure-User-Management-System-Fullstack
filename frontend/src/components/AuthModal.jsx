import { useState } from "react";
import toast from "react-hot-toast";
import { login, register } from "../auth/authService";

const AuthModal = ({ type, close }) => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    mobile: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const mobileRegex = /^[6-9]\d{9}$/;

    if (!emailRegex.test(form.email)) {
      toast.error("Invalid email format");
      return false;
    }
    if (form.password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return false;
    }
    if (type === "register" && !mobileRegex.test(form.mobile)) {
      toast.error("Mobile must start with 6-9 and be 10 digits");
      return false;
    }
    return true;
  };

  const handleSubmit = async () => {
    if (!validate()) return;

    try {
      if (type === "login") {
        await login(form.email, form.password);
        toast.success("Login successful");
        window.location.reload();
      } else {
        await register(form);
        toast.success("Registration successful");
        close();
      }
    } catch {
      toast.error("Something went wrong");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex justify-center items-center">
      <div className="bg-gray-900 text-white p-6 rounded w-[350px]">
        <h2 className="text-xl font-bold mb-4 capitalize">{type}</h2>

        {type === "register" && (
          <>
            <input
              name="name"
              placeholder="Name"
              onChange={handleChange}
              className="input"
            />
            <input
              name="mobile"
              placeholder="Mobile"
              onChange={handleChange}
              className="input"
            />
          </>
        )}

        <input
          name="email"
          placeholder="Email"
          onChange={handleChange}
          className="input"
        />
        <input
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
          className="input"
        />

        <button
          onClick={handleSubmit}
          className="bg-blue-600 w-full py-2 mt-3 rounded"
        >
          {type.toUpperCase()}
        </button>

        <button
          onClick={close}
          className="text-sm mt-3 text-gray-400"
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

export default AuthModal;
