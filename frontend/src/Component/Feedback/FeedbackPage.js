// src/pages/FeedbackPage.js
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../user/AuthContext";

export default function FeedbackPage() {
  const navigate = useNavigate();
  const [inputs, setInputs] = useState({
    name: "",
    email: "",
    rating: 0,
    comment: "",
  });
  const [errors, setErrors] = useState({});
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("date");
  const [sortOrder, setSortOrder] = useState("desc");
  const [filterRating, setFilterRating] = useState("all");
  const { userId } = useAuth();
  const [currentUser, setCurrentUser] = useState(null);

  const URL = "http://localhost:5000/feedback";

  // ✅ Get current user information from localStorage
  const getCurrentUser = () => {
    const userEmail = localStorage.getItem("userEmail");
    const userName = localStorage.getItem("userName");
    const userId = localStorage.getItem("userId");
    
    console.log("Debug - localStorage values:", { userEmail, userName, userId });
    
    // Check if user is logged in (has userId)
    if (userId && userEmail && userName) {
      setCurrentUser({ email: userEmail, name: userName, id: userId });
      console.log("Debug - User logged in:", { email: userEmail, name: userName, id: userId });
    } else {
      setCurrentUser(null);
      console.log("Debug - No user logged in");
    }
  };

  // ✅ Fetch all feedbacks
  const fetchFeedbacks = async () => {
    try {
      const res = await axios.get(URL);
      setFeedbacks(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("Error fetching feedbacks:", err);
    }
  };

  useEffect(() => {
    getCurrentUser();
    fetchFeedbacks();
  }, [userId]);

  const handleChange = (e) => {
    setInputs({ ...inputs, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleStarClick = (value) => {
    setInputs({
      ...inputs,
      rating: inputs.rating === value ? 0 : value, // toggle star
    });
    setErrors({ ...errors, rating: "" });
  };

  const validate = () => {
    let temp = {};

    if (!inputs.rating || inputs.rating < 1 || inputs.rating > 5)
      temp.rating = "Please select a rating";

    setErrors(temp);
    return Object.keys(temp).length === 0;
  };

  // ✅ Add Feedback
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      setLoading(true);

      const payload = {
        userId,
        rating: inputs.rating,
        comment: inputs.comment || "",
      };

      await axios.post(URL, payload);
      setInputs({ rating: 0, comment: "" });
      await fetchFeedbacks();
    } catch (err) {
      console.error("Error submitting feedback:", err);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Delete feedback
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this feedback?"))
      return;
    try {
      await axios.delete(`${URL}/${id}`, {
        data: { email: currentUser?.email }
      });
      await fetchFeedbacks();
    } catch (err) {
      console.error("Error deleting feedback:", err);
    }
  };

  // ✅ Current logged-in user email
  const currentUserEmail = currentUser?.email;

  // ✅ Filter and sort feedbacks
  const filteredFeedbacks = feedbacks
    .filter((fb) => {
      const matchesSearch =
        fb.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        fb.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        fb.comment.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesRating =
        filterRating === "all" || fb.rating.toString() === filterRating;

      return matchesSearch && matchesRating;
    })
    .sort((a, b) => {
      let aValue, bValue;

      switch (sortBy) {
        case "name":
          aValue = a.name.toLowerCase();
          bValue = b.name.toLowerCase();
          break;
        case "rating":
          aValue = a.rating;
          bValue = b.rating;
          break;
        case "date":
        default:
          aValue = new Date(a.createdAt);
          bValue = new Date(b.createdAt);
          break;
      }

      if (sortOrder === "asc") {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

  // ✅ Get rating color
  const getRatingColor = (rating) => {
    const colors = {
      1: "text-red-500 bg-red-50",
      2: "text-orange-500 bg-orange-50",
      3: "text-yellow-500 bg-yellow-50",
      4: "text-blue-500 bg-blue-50",
      5: "text-green-500 bg-green-50",
    };
    return colors[rating] || "text-gray-500 bg-gray-50";
  };

  // ✅ Get rating label
  const getRatingLabel = (rating) => {
    const labels = {
      1: "Poor",
      2: "Fair",
      3: "Good",
      4: "Very Good",
      5: "Excellent",
    };
    return labels[rating] || "Unknown";
  };

  // ✅ Format date
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

 return (
  <div className="min-h-screen py-10 px-6" style={{ backgroundColor: "#E6F0FA" }}>
    <div className="max-w-6xl mx-auto space-y-12">

      {/* 📝 Feedback Form Section */}
      <div className="bg-white rounded-2xl shadow-lg p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center gap-10 md:gap-16">
        
        {/* Left Side - Info */}
        <div className="w-full md:w-1/2">
          <h2 className="text-4xl font-bold mb-4" style={{ color: "#1A3D6D" }}>
            Contact Us
          </h2>
          <p className="mb-6 leading-relaxed" style={{ color: "#3E5F99" }}>
            Email, call, or complete the form to share your experience with us. 
            Your valuable feedback helps us improve and provide a better service for you.
          </p>

          <ul className="space-y-2 text-sm" style={{ color: "#3E5F99" }}>
            <li>📧 <strong>Email:</strong> hello@getzzfitness.com</li>
            <li>☎️ <strong>Phone:</strong> +94 11 234 5678</li>
            
          </ul>

          <div className="flex flex-col sm:flex-row gap-4 mt-8 text-sm" style={{ color: "#3E5F99" }}>
            <div>
              <h4 className="font-semibold mb-1" style={{ color: "#1A3D6D" }}>Customer Support</h4>
              <p>Help with memberships, schedules, and inquiries.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-1" style={{ color: "#1A3D6D" }}>Feedback & Suggestions</h4>
              <p>Tell us what you love and how we can improve.</p>
            </div>
          </div>
        </div>

        {/* Right Side - Feedback Form */}
        <div className="w-full md:w-1/2">
          <h2 className="text-2xl font-semibold mb-6 text-center md:text-left" style={{ color: "#1A3D6D" }}>
            Share Your Feedback
          </h2>
          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Rating */}
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: "#3E5F99" }}>
                Rating <span className="text-red-500">*</span>
              </label>
              <div className="flex space-x-2 justify-center md:justify-start">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => handleStarClick(star)}
                    className={`w-10 h-10 flex items-center justify-center rounded-full transition border ${
                      inputs.rating >= star
                        ? "bg-yellow-400 border-yellow-400"
                        : "bg-gray-100 hover:bg-gray-200 border-gray-300"
                    }`}
                  >
                    ⭐
                  </button>
                ))}
              </div>
              {errors.rating && (
                <p className="text-red-500 text-sm mt-1">{errors.rating}</p>
              )}
            </div>

            {/* Comment */}
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: "#3E5F99" }}>
                Comment (Optional)
              </label>
              <textarea
                name="comment"
                rows="4"
                value={inputs.comment}
                onChange={handleChange}
                className="block w-full rounded-lg border shadow-sm px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none"
                style={{
                  borderColor: "#B0C6E0",
                  focusBorderColor: "#007BFF",
                  focusRingColor: "#007BFF",
                }}
                placeholder="Tell us about your experience..."
              ></textarea>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full font-semibold py-3 rounded-lg shadow-md transition disabled:opacity-60"
              style={{
                backgroundColor: "#007BFF",
                color: "#FFFFFF",
              }}
              onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#0066d1")}
              onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#007BFF")}
            >
              {loading ? "Saving..." : "Submit Feedback"}
            </button>
          </form>
        </div>
      </div>

      {/* 💬 Professional Feedback Table Section */}
      <div className="bg-white shadow-xl rounded-2xl overflow-hidden w-full">
        {/* Table Header */}
        <div
          className="px-4 sm:px-6 lg:px-8 py-4 sm:py-6"
          style={{
            background: "linear-gradient(to right, #007BFF, #1A3D6D)",
          }}
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-2">
                All Feedback
              </h2>
              <p className="text-blue-100 text-sm sm:text-base">
                {filteredFeedbacks.length} of {feedbacks.length} feedback entries
              </p>
            </div>

            {/* Search and Filters */}
            <div className="flex flex-col sm:flex-row gap-3">
              {/* Search */}
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search feedback..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full sm:w-56 lg:w-64 px-4 py-2 pl-10 pr-4 text-sm rounded-lg focus:outline-none focus:ring-2"
                  style={{
                    border: "1px solid #B0C6E0",
                    color: "#1A3D6D",
                    focusRingColor: "#007BFF",
                  }}
                />
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span style={{ color: "#007BFF" }}>🔍</span>
                </div>
              </div>

              {/* Rating Filter */}
              <select
                value={filterRating}
                onChange={(e) => setFilterRating(e.target.value)}
                className="px-4 py-2 text-sm rounded-lg focus:outline-none focus:ring-2"
                style={{
                  border: "1px solid #B0C6E0",
                  color: "#1A3D6D",
                  focusRingColor: "#007BFF",
                }}
              >
                <option value="all">All Ratings</option>
                <option value="5">5 Stars</option>
                <option value="4">4 Stars</option>
                <option value="3">3 Stars</option>
                <option value="2">2 Stars</option>
                <option value="1">1 Star</option>
              </select>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto max-h-96 sm:max-h-[500px] lg:max-h-[600px]">
            {filteredFeedbacks.length > 0 ? (
              <table
                className="w-full min-w-[800px]"
                style={{
                  tableLayout: "fixed",
                  width: "100%",
                  minWidth: "800px",
                }}
              >
                <thead
                  className="bg-gray-50 border-b border-gray-200 sticky top-0 z-10"
                  style={{
                    backgroundColor: "#f9fafb",
                    borderBottom: "1px solid #e5e7eb",
                  }}
                >
                  <tr>
                    <th
                      className="px-3 sm:px-4 lg:px-6 py-3 sm:py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider"
                      style={{ width: "16.66%" }}
                    >
                      <button
                        onClick={() => {
                          setSortBy("name");
                          setSortOrder(
                            sortBy === "name" && sortOrder === "asc"
                              ? "desc"
                              : "asc"
                          );
                        }}
                        className="flex items-center space-x-1 hover:text-gray-900 transition-colors"
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "4px",
                        }}
                      >
                        <span>Customer</span>
                        <span className="text-gray-400">⇅</span>
                      </button>
                    </th>
                    <th
                      className="px-3 sm:px-4 lg:px-6 py-3 sm:py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider"
                      style={{ width: "16.66%" }}
                    >
                      Contact
                    </th>
                    <th
                      className="px-3 sm:px-4 lg:px-6 py-3 sm:py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider"
                      style={{ width: "16.66%" }}
                    >
                      <button
                        onClick={() => {
                          setSortBy("rating");
                          setSortOrder(
                            sortBy === "rating" && sortOrder === "asc"
                              ? "desc"
                              : "asc"
                          );
                        }}
                        className="flex items-center space-x-1 hover:text-gray-900 transition-colors"
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "4px",
                        }}
                      >
                        <span>Rating</span>
                        <span className="text-gray-400">⇅</span>
                      </button>
                    </th>
                    <th
                      className="px-3 sm:px-4 lg:px-6 py-3 sm:py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider"
                      style={{ width: "33.33%" }}
                    >
                      Feedback
                    </th>
                    <th
                      className="px-3 sm:px-4 lg:px-6 py-3 sm:py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider"
                      style={{ width: "16.66%" }}
                    >
                      <button
                        onClick={() => {
                          setSortBy("date");
                          setSortOrder(
                            sortBy === "date" && sortOrder === "asc"
                              ? "desc"
                              : "asc"
                          );
                        }}
                        className="flex items-center space-x-1 hover:text-gray-900 transition-colors"
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "4px",
                        }}
                      >
                        <span>Date</span>
                        <span className="text-gray-400">⇅</span>
                      </button>
                    </th>
                    <th
                      className="px-3 sm:px-4 lg:px-6 py-3 sm:py-4 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider"
                      style={{ width: "16.66%" }}
                    >
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredFeedbacks.map((fb, index) => (
                    <tr
                      key={fb._id}
                      className="hover:bg-gray-50 transition-colors duration-200 group"
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      {/* Customer Info */}
                      <td className="px-3 sm:px-4 lg:px-6 py-3 sm:py-4">
                        <div className="flex items-center">
                          <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-semibold text-xs sm:text-sm flex-shrink-0">
                            {fb.name.charAt(0).toUpperCase()}
                          </div>
                          <div className="ml-2 sm:ml-4 min-w-0">
                            <div className="text-xs sm:text-sm font-medium text-gray-900 truncate">
                              {fb.name}
                            </div>
                            <div className="text-xs text-gray-500">
                              Customer
                            </div>
                          </div>
                        </div>
                      </td>

                      {/* Contact */}
                      <td className="px-3 sm:px-4 lg:px-6 py-3 sm:py-4">
                        <div
                          className="text-xs sm:text-sm text-gray-900 truncate"
                          title={fb.email}
                        >
                          {fb.email}
                        </div>
                      </td>

                      {/* Rating */}
                      <td className="px-3 sm:px-4 lg:px-6 py-3 sm:py-4">
                        <div className="flex flex-col space-y-1">
                          {/* Stars Row */}
                          <div className="flex items-center space-x-1">
                            {[...Array(5)].map((_, i) => (
                              <span
                                key={i}
                                className={`text-sm ${i < fb.rating ? "text-yellow-400" : "text-gray-300"}`}
                              >
                                ⭐
                              </span>
                            ))}
                            <span className="ml-2 text-sm font-semibold text-gray-700">
                              {fb.rating}/5
                            </span>
                          </div>
                          {/* Rating Label */}
                          <div
                            className={`text-xs font-medium ${getRatingColor(fb.rating).split(" ")[0]}`}
                          >
                            {getRatingLabel(fb.rating)}
                          </div>
                        </div>
                      </td>

                      {/* Feedback */}
                      <td className="px-3 sm:px-4 lg:px-6 py-3 sm:py-4">
                        <div className="text-xs sm:text-sm text-gray-900">
                          <p className="line-clamp-2 sm:line-clamp-3">
                            {fb.comment}
                          </p>
                        </div>
                      </td>

                      {/* Date */}
                      <td className="px-3 sm:px-4 lg:px-6 py-3 sm:py-4">
                        <div className="text-xs sm:text-sm text-gray-900">
                          <div className="hidden sm:block">
                            {formatDate(fb.createdAt)}
                          </div>
                          <div className="sm:hidden">
                            {new Date(fb.createdAt).toLocaleDateString()}
                          </div>
                        </div>
                      </td>

                      {/* Actions */}
                      <td className="px-3 sm:px-4 lg:px-6 py-3 sm:py-4 text-center">
                        {(() => {
                          console.log("Debug - Action check:", { 
                            currentUserEmail, 
                            feedbackEmail: fb.email, 
                            isMatch: currentUserEmail && currentUserEmail === fb.email 
                          });
                          return currentUserEmail && currentUserEmail === fb.email;
                        })() ? (
                          <div className="flex flex-col sm:flex-row items-center justify-center space-y-1 sm:space-y-0 sm:space-x-2">
                            <button
                              onClick={() =>
                                navigate(`/villa-feedback/edit/${fb._id}`)
                              }
                              className="inline-flex items-center px-2 sm:px-3 py-1 sm:py-1.5 border border-transparent text-xs font-medium rounded-md text-yellow-700 bg-yellow-100 hover:bg-yellow-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500 transition-colors duration-200"
                            >
                              <span className="hidden sm:inline">✏️ Edit</span>
                              <span className="sm:hidden">✏️</span>
                            </button>
                            <button
                              onClick={() => handleDelete(fb._id)}
                              className="inline-flex items-center px-2 sm:px-3 py-1 sm:py-1.5 border border-transparent text-xs font-medium rounded-md text-red-700 bg-red-100 hover:bg-red-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors duration-200"
                            >
                              <span className="hidden sm:inline">
                                🗑️ Delete
                              </span>
                              <span className="sm:hidden">🗑️</span>
                            </button>
                          </div>
                        ) : (
                          <span className="text-xs text-gray-400">
                            -
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="text-center py-12 px-4">
                <div className="w-16 h-16 sm:w-24 sm:h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl sm:text-4xl text-gray-400">💬</span>
                </div>
                <h3 className="text-base sm:text-lg font-medium text-gray-900 mb-2">
                  No feedback found
                </h3>
                <p className="text-sm sm:text-base text-gray-500">
                  {searchTerm || filterRating !== "all"
                    ? "Try adjusting your search or filter criteria"
                    : "Be the first to share your feedback!"}
                </p>
              </div>
            )}
          </div>

          {/* Table Footer */}
          {filteredFeedbacks.length > 0 && (
            <div className="bg-gray-50 px-4 sm:px-6 py-3 sm:py-4 border-t border-gray-200">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
                <div className="text-xs sm:text-sm text-gray-500">
                  Showing {filteredFeedbacks.length} feedback entries
                </div>
                <div className="text-xs sm:text-sm text-gray-500">
                  Sorted by {sortBy} (
                  {sortOrder === "asc" ? "ascending" : "descending"})
                </div>
              </div>
            </div>
          )}
      </div>
    </div>
  </div>
);

}
