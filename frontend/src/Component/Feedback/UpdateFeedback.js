// src/pages/UpdateFeedbackPage.jsx
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

export default function UpdateFeedbackPage() {
  const { id } = useParams(); // feedback id from URL
  const navigate = useNavigate();
  const [inputs, setInputs] = useState({
    rating: 0,
    comment: "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const URL = "http://localhost:5000/feedback";

  // ✅ Fetch existing feedback
  useEffect(() => {
    const fetchFeedback = async () => {
      try {
        const res = await axios.get(`${URL}/${id}`);
        setInputs({
          rating: res.data.rating,
          comment: res.data.comment
        });
      } catch (err) {
        console.error("Error fetching feedback:", err);
      }
    };
    fetchFeedback();
  }, [id]);

  const handleChange = (e) => {
    setInputs({ ...inputs, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleStarClick = (value) => {
    setInputs({
      ...inputs,
      rating: inputs.rating === value ? 0 : value,
    });
    setErrors({ ...errors, rating: "" });
  };

  const validate = () => {
    let temp = {};
    if (!inputs.rating || inputs.rating < 1 || inputs.rating > 5)
      temp.rating = "Please select a rating";
    if (!inputs.comment.trim()) temp.comment = "Comment is required";
    else if (inputs.comment.trim().length < 5)
      temp.comment = "Comment must be at least 5 characters";
    setErrors(temp);
    return Object.keys(temp).length === 0;
  };

  // ✅ Update feedback via axios PUT
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      setLoading(true);

      // Get current user data from localStorage
      const userEmail = localStorage.getItem("userEmail");
      const userName = localStorage.getItem("userName");

      // Prepare update data with current user info
      const updateData = {
        name: userName,
        email: userEmail,
        rating: inputs.rating,
        comment: inputs.comment
      };

      // Actual axios call
      const res = await axios.put(`${URL}/${id}`, updateData);

      console.log("✅ Feedback updated:", res.data);

      // Navigate back to feedback list
      navigate("/villa-feedbackpage");
    } catch (err) {
      console.error("❌ Error updating feedback:", err.response?.data || err.message);
      alert("Failed to update feedback. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 flex items-center justify-center px-4 py-10">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-lg">
        <h1 className="text-3xl font-bold text-center text-gray-900 mb-8">
          Update Feedback
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Rating */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Rating
            </label>
            <div className="flex space-x-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => handleStarClick(star)}
                  className={`w-10 h-10 flex items-center justify-center rounded-full transition ${
                    inputs.rating >= star
                      ? "bg-yellow-400"
                      : "bg-gray-200 hover:bg-gray-300"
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
            <label className="block text-sm font-medium text-gray-700">
              Comment
            </label>
            <textarea
              name="comment"
              rows="3"
              value={inputs.comment}
              onChange={handleChange}
              className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-600 focus:ring-blue-600 px-4 py-2"
              placeholder="Update your experience..."
            ></textarea>
            {errors.comment && (
              <p className="text-red-500 text-sm mt-1">{errors.comment}</p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg shadow-md transition disabled:opacity-60"
          >
            {loading ? "Updating..." : "Update Feedback"}
          </button>
        </form>
      </div>
    </div>
  );
}
