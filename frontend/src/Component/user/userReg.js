import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const UserRegister = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phoneNumber: "",
    password: "",
    role: "farmer",
    farmCity: "",
    country: "",
  });

  const [errors, setErrors] = useState({});

  // Helpers
  const onlyDigits = (val) => val.replace(/\D/g, "");
  const isStrongPassword = (pw) =>
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?#&])[A-Za-z\d@$!%*?#&]{8,}$/.test(pw);
  const isValidEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const isValidPhone = (phone) =>
    /^\d{10,15}$/.test(phone);

  // Validate before submit
  const validate = () => {
    const temp = {};

    if (!isValidEmail(formData.email)) {
      temp.email = "Enter a valid email (e.g., name@example.com)";
    }

    if (!isValidPhone(formData.phoneNumber)) {
      temp.phoneNumber = "Phone must be 10–15 digits";
    }

    if (!isStrongPassword(formData.password)) {
      temp.password =
        "Password must be 8+ chars with uppercase, lowercase, number, and special char";
    }

    setErrors(temp);
    return Object.keys(temp).length === 0;
  };

  // Generic change handler + special handling for phone
  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "phoneNumber") {
      const digits = onlyDigits(value).slice(0, 15); // hard cap 15
      setFormData((prev) => ({ ...prev, phoneNumber: digits }));
      // Clear phone error live if valid
      if (errors.phoneNumber && /^\d{0,15}$/.test(digits)) {
        setErrors((prev) => ({ ...prev, phoneNumber: undefined }));
      }
      return;
    }

    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Extra hard block for typing non-numeric keys
  const handlePhoneKeyDown = (e) => {
    const allowedControl = [
      "Backspace",
      "Delete",
      "ArrowLeft",
      "ArrowRight",
      "Home",
      "End",
      "Tab",
    ];
    const isCtrlCombo =
      e.ctrlKey || e.metaKey; // allow copy/paste/select all, etc.

    const isDigit = e.key >= "0" && e.key <= "9";
    if (isDigit || allowedControl.includes(e.key) || isCtrlCombo) return;

    // Block everything else (letters, symbols)
    e.preventDefault();
  };

  // Sanitize paste for phone
  const handlePhonePaste = (e) => {
    e.preventDefault();
    const paste = (e.clipboardData || window.clipboardData).getData("text");
    const digits = onlyDigits(paste).slice(0, 15);
    setFormData((prev) => ({ ...prev, phoneNumber: digits }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/register",
        formData
      );
      alert("Registration successful ✅");
      console.log(response.data);
      navigate("/login");
    } catch (err) {
      alert("Registration failed ❌");
      console.error(err);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-green-50 to-blue-50">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-xl px-8 pt-6 pb-8 w-full max-w-md"
      >
        <h2 className="text-2xl font-bold text-center text-blue-900 mb-6">
          User Registration
        </h2>

        {/* Name */}
        <label htmlFor="name" className="block text-gray-700 font-semibold mb-1">
          Full Name
        </label>
        <input
          id="name"
          type="text"
          name="name"
          placeholder="Enter your name"
          required
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        {/* (No extra validation requested for name) */}

        {/* Email */}
        <label htmlFor="email" className="block text-gray-700 font-semibold mb-1">
          Email
        </label>
        <input
          id="email"
          type="email"
          name="email"
          placeholder="Enter your email"
          required
          onChange={handleChange}
          className={`w-full border rounded-lg px-3 py-2 mb-1 focus:outline-none focus:ring-2 focus:ring-blue-400 ${
            errors.email ? "border-red-400" : "border-gray-300"
          }`}
        />
        {errors.email && (
          <p className="text-red-600 text-sm mb-3">{errors.email}</p>
        )}

        {/* Phone (numeric only) */}
        <label
          htmlFor="phoneNumber"
          className="block text-gray-700 font-semibold mb-1"
        >
          Phone Number
        </label>
        <input
          id="phoneNumber"
          type="tel"                 // better mobile keyboard
          inputMode="numeric"        // mobile numeric keypad
          pattern="[0-9]*"           // hint for virtual keyboards
          name="phoneNumber"
          placeholder="Enter phone number"
          required
          value={formData.phoneNumber}
          onChange={handleChange}
          onKeyDown={handlePhoneKeyDown}
          onPaste={handlePhonePaste}
          maxLength={15}
          className={`w-full border rounded-lg px-3 py-2 mb-1 focus:outline-none focus:ring-2 focus:ring-blue-400 ${
            errors.phoneNumber ? "border-red-400" : "border-gray-300"
          }`}
        />
        {errors.phoneNumber && (
          <p className="text-red-600 text-sm mb-3">{errors.phoneNumber}</p>
        )}

        {/* Password */}
        <label
          htmlFor="password"
          className="block text-gray-700 font-semibold mb-1"
        >
          Password
        </label>
        <input
          id="password"
          type="password"
          name="password"
          placeholder="Create a password"
          required
          onChange={handleChange}
          className={`w-full border rounded-lg px-3 py-2 mb-1 focus:outline-none focus:ring-2 focus:ring-blue-400 ${
            errors.password ? "border-red-400" : "border-gray-300"
          }`}
        />
        {errors.password && (
          <p className="text-red-600 text-sm mb-3">{errors.password}</p>
        )}

        {/* Role */}
        <label
          htmlFor="role"
          className="block text-gray-700 font-semibold mb-1"
        >
          Role
        </label>
        <select
          id="role"
          name="role"
          onChange={handleChange}
          required
          className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          <option value="farmer">Farmer</option>
          <option value="visitor">Visitor</option>
        </select>

        {/* Farm City / Country */}
        {formData.role === "farmer" && (
          <>
            <label
              htmlFor="farmCity"
              className="block text-gray-700 font-semibold mb-1"
            >
              Farm City
            </label>
            <input
              id="farmCity"
              type="text"
              name="farmCity"
              placeholder="Enter farm city"
              required
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </>
        )}

        {formData.role === "visitor" && (
          <>
            <label
              htmlFor="country"
              className="block text-gray-700 font-semibold mb-1"
            >
              Country
            </label>
            <input
              id="country"
              type="text"
              name="country"
              placeholder="Enter country"
              required
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </>
        )}

        {/* Button */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition duration-200"
        >
          Register
        </button>
      </form>
    </div>
  );
};

export default UserRegister;
