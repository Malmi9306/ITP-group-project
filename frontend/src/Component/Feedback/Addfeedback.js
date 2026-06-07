import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function FeedbackForm() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [inputs, setInputs] = useState({
    name: "",
    email: "",
    rating: 0,
    comment: "",
    feedbackType: "",
  });
  const [errors, setErrors] = useState({});

  // Auto-fill email from current user
  useEffect(() => {
    const userEmail = localStorage.getItem("userEmail");
    const userName = localStorage.getItem("userName");
    
    if (userEmail) {
      setInputs(prev => ({
        ...prev,
        email: userEmail
      }));
    }
    
    if (userName) {
      setInputs(prev => ({
        ...prev,
        name: userName
      }));
    }
  }, []);

  const handleChange = (e) => {
    setInputs({ ...inputs, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  // ⭐ Professional star rating handlers
  const handleStarClick = (value) => {
    setInputs({
      ...inputs,
      rating: value,
    });
    setErrors({ ...errors, rating: "" });
  };

  const handleStarHover = (value) => {
    setHoveredRating(value);
  };

  const handleStarLeave = () => {
    setHoveredRating(0);
  };

  const getRatingLabel = (rating) => {
    const labels = {
      1: "Poor",
      2: "Fair", 
      3: "Good",
      4: "Very Good",
      5: "Excellent"
    };
    return labels[rating] || "";
  };

  const getRatingColor = (rating) => {
    const colors = {
      1: "text-red-500",
      2: "text-orange-500",
      3: "text-yellow-500", 
      4: "text-blue-500",
      5: "text-green-500"
    };
    return colors[rating] || "text-gray-400";
  };

  const validate = () => {
    let temp = {};
    if (!inputs.name.trim()) temp.name = "Name is required";
    else if (inputs.name.trim().length < 2) temp.name = "Name must be at least 2 characters";
    
    if (!inputs.email.trim()) temp.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(inputs.email)) temp.email = "Please enter a valid email address";
    
    if (!inputs.rating || inputs.rating < 1 || inputs.rating > 5)
      temp.rating = "Please select a rating";
    
    if (!inputs.feedbackType.trim()) temp.feedbackType = "Please select feedback type";
    
    if (!inputs.comment.trim()) temp.comment = "Comment is required";
    else if (inputs.comment.trim().length < 10)
      temp.comment = "Comment must be at least 10 characters";
    else if (inputs.comment.trim().length > 500)
      temp.comment = "Comment must be less than 500 characters";
    
    setErrors(temp);
    return Object.keys(temp).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setSuccess(false);

    try {
      await axios.post("http://localhost:5000/feedback", inputs);
      setSuccess(true);
      setTimeout(() => {
        navigate("/villa-feedbackpage");
      }, 2000);
    } catch (err) {
      console.error("Error submitting feedback:", err);
      setErrors({
        submit: "Failed to submit feedback. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setInputs({
      name: "",
      email: "",
      rating: 0,
      comment: "",
      feedbackType: "",
    });
    setErrors({});
    setSuccess(false);
  };

  const feedbackTypes = [
    "General Feedback",
    "Bug Report",
    "Feature Request",
    "Complaint",
    "Compliment",
    "Suggestion"
  ];

  if (success) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">✅</span>
            </div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Thank You!</h2>
            <p className="text-gray-600 mb-6">Your feedback has been submitted successfully</p>
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600 mx-auto"></div>
            <p className="text-sm text-gray-500 mt-2">Redirecting to feedback page...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl">💬</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Share Your Feedback</h1>
          <p className="text-gray-600">Help us improve by sharing your experience</p>
        </div>

        {/* Form */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Personal Information */}
            <div className="border-b border-gray-200 pb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Personal Information</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={inputs.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className={`w-full px-4 py-3 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                      errors.name ? 'border-red-300 bg-red-50' : 'border-gray-300 hover:border-gray-400'
                    }`}
                  />
                  {errors.name && (
                    <span className="text-red-500 text-xs mt-1 block">
                      {errors.name}
                    </span>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={inputs.email}
                    onChange={handleChange}
                    placeholder="example@email.com"
                    className={`w-full px-4 py-3 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                      errors.email ? 'border-red-300 bg-red-50' : 'border-gray-300 hover:border-gray-400'
                    }`}
                  />
                  {errors.email && (
                    <span className="text-red-500 text-xs mt-1 block">
                      {errors.email}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Feedback Details */}
            <div className="border-b border-gray-200 pb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Feedback Details</h3>
              
              {/* Feedback Type */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Feedback Type <span className="text-red-500">*</span>
                </label>
                <select
                  name="feedbackType"
                  value={inputs.feedbackType}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                    errors.feedbackType ? 'border-red-300 bg-red-50' : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  <option value="">Select feedback type</option>
                  {feedbackTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
                {errors.feedbackType && (
                  <span className="text-red-500 text-xs mt-1 block">
                    {errors.feedbackType}
                  </span>
                )}
              </div>

              {/* Professional Rating Scale */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-4">
                  Overall Rating <span className="text-red-500">*</span>
                </label>
                
                {/* Rating Scale Container */}
                <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                  <div className="flex items-center justify-center space-x-1 mb-4">
                    {[1, 2, 3, 4, 5].map((star) => {
                      const isActive = (hoveredRating || inputs.rating) >= star;
                      const isHovered = hoveredRating === star;
                      
                      return (
                        <button
                          key={star}
                          type="button"
                          onClick={() => handleStarClick(star)}
                          onMouseEnter={() => handleStarHover(star)}
                          onMouseLeave={handleStarLeave}
                          className={`relative w-14 h-14 flex items-center justify-center rounded-full transition-all duration-300 transform ${
                            isActive
                              ? "bg-gradient-to-br from-yellow-400 to-yellow-500 text-yellow-900 shadow-lg scale-110"
                              : "bg-white text-gray-300 hover:bg-gray-100 hover:scale-105"
                          } ${isHovered ? "ring-4 ring-yellow-200" : ""}`}
                        >
                          <span className="text-2xl">⭐</span>
                          
                          {/* Tooltip */}
                          <div className={`absolute -top-12 left-1/2 transform -translate-x-1/2 px-2 py-1 bg-gray-800 text-white text-xs rounded-md opacity-0 transition-opacity duration-200 ${
                            isHovered ? "opacity-100" : ""
                          }`}>
                            {getRatingLabel(star)}
                            <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-800"></div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                  
                  {/* Rating Display */}
                  <div className="text-center">
                    {(hoveredRating || inputs.rating) > 0 && (
                      <div className="inline-flex items-center space-x-2">
                        <span className={`text-lg font-semibold ${getRatingColor(hoveredRating || inputs.rating)}`}>
                          {hoveredRating || inputs.rating}/5
                        </span>
                        <span className={`text-sm font-medium ${getRatingColor(hoveredRating || inputs.rating)}`}>
                          {getRatingLabel(hoveredRating || inputs.rating)}
                        </span>
                      </div>
                    )}
                    {!hoveredRating && !inputs.rating && (
                      <span className="text-sm text-gray-500">
                        Click on a star to rate your experience
                      </span>
                    )}
                  </div>
                  
                  {/* Rating Labels */}
                  <div className="flex justify-between mt-4 text-xs text-gray-500">
                    <span>Poor</span>
                    <span>Fair</span>
                    <span>Good</span>
                    <span>Very Good</span>
                    <span>Excellent</span>
                  </div>
                </div>
                
                {errors.rating && (
                  <span className="text-red-500 text-xs mt-2 block">
                    {errors.rating}
                  </span>
                )}
              </div>

              {/* Comment */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Your Feedback <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="comment"
                  rows={4}
                  value={inputs.comment}
                  onChange={handleChange}
                  placeholder="Please share your detailed feedback, suggestions, or experience..."
                  className={`w-full px-4 py-3 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-none ${
                    errors.comment ? 'border-red-300 bg-red-50' : 'border-gray-300 hover:border-gray-400'
                  }`}
                />
                {errors.comment && (
                  <span className="text-red-500 text-xs mt-1 block">
                    {errors.comment}
                  </span>
                )}
                <p className="text-xs text-gray-500 mt-1">
                  {inputs.comment.length}/500 characters
                </p>
              </div>
            </div>

            {/* Error Message */}
            {errors.submit && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-red-800 text-sm">{errors.submit}</p>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 flex items-center justify-center"
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Submitting...
                  </>
                ) : (
                  "Submit Feedback"
                )}
              </button>
              
              <button
                type="button"
                onClick={resetForm}
                className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-3 px-6 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
              >
                Reset Form
              </button>
            </div>
          </form>
        </div>

        {/* Back Link */}
        <div className="text-center mt-6">
          <button
            onClick={() => navigate("/villa-feedbackpage")}
            className="text-gray-500 hover:text-gray-700 text-sm transition-colors flex items-center justify-center mx-auto"
          >
            ← Back to Feedback Page
          </button>
        </div>
      </div>
    </div>
  );
}

