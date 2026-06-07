import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { useAuth as useUserAuth } from "./AuthContext"; // Farmer/Visitor context
import { useAdminAuth } from "../Admin/AuthContext";    // Admin context

const Login = () => {
  const navigate = useNavigate();
  const { setUserId } = useUserAuth();
  const { setAdminId } = useAdminAuth();

  const [inputs, setInputs] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setInputs({ ...inputs, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        inputs
      );
      const user = res.data.user;

      if (user.role === "admin") {
        localStorage.setItem("adminId", user.id);
        setAdminId(user.id);
        navigate("/admin-page");
      } else {
        localStorage.setItem("userId", user.id);
        localStorage.setItem("userEmail", user.email);
        localStorage.setItem("userName", user.name);
        setUserId(user.id);

        if (user.role === "farmer") {
          navigate("/");
        } else if (user.role === "visitor") {
          navigate("/villa-home");
        } else {
          alert("Unknown role. Cannot redirect.");
        }
      }
    } catch (err) {
      alert("Incorrect email or password ❌");
      console.error("Login error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-green-50 to-blue-50">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-xl px-8 pt-6 pb-8 w-full max-w-md border-t-4 border-green-600"
      >
        <h2 className="text-2xl font-bold text-center text-blue-900 mb-6">
          Login
        </h2>

        {/* Email */}
        <div className="mb-4 flex flex-col">
          <label
            htmlFor="email"
            className="text-gray-700 font-semibold mb-1"
          >
            Email
          </label>
          <input
            id="email"
            type="email"
            name="email"
            placeholder="Enter your email"
            required
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
          />
        </div>

        {/* Password */}
        <div className="mb-6 flex flex-col">
          <label
            htmlFor="password"
            className="text-gray-700 font-semibold mb-1"
          >
            Password
          </label>
          <input
            id="password"
            type="password"
            name="password"
            placeholder="Enter your password"
            required
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
          />
        </div>

        {/* Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white py-2 rounded-lg hover:from-green-600 hover:to-green-700 transition duration-200 disabled:opacity-50"
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <p className="text-sm text-center text-gray-600 mt-4">
          Are you a new user?{" "}
          <Link to="/register" className="text-blue-600 hover:underline">
            Register
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
