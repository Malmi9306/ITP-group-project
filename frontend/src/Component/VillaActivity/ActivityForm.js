// ✅ ActivityForm.jsx — With 1–4 images, validation & Back button
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const ActivityForm = ({ onActivityAdded, onActivityUpdated, editingActivity, setEditingActivity, onSuccess }) => {
  const [activity, setActivity] = useState({
    title: "",
    description: "",
    date: "",
    time: "",
    location: "",
  });
  const [images, setImages] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  // ✅ Load existing data for editing
  useEffect(() => {
    if (editingActivity) {
      setActivity({
        title: editingActivity.title,
        description: editingActivity.description,
        date: editingActivity.date ? editingActivity.date.split("T")[0] : "",
        time: editingActivity.time,
        location: editingActivity.location,
      });

      if (editingActivity.images && editingActivity.images.length > 0) {
        const urls = editingActivity.images.map(
          (_, i) => `http://localhost:5000/api/activities/${editingActivity._id}/image/${i}`
        );
        setPreviews(urls);
      }
      setImages([]);
    }
  }, [editingActivity]);

  const handleChange = (e) => {
    setActivity({ ...activity, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    const selected = Array.from(e.target.files);
    if (selected.length > 4) {
      setErrors({ ...errors, image: "You can upload a maximum of 4 images." });
      return;
    }
    if (selected.length < 1) {
      setErrors({ ...errors, image: "Please upload at least 1 image." });
      return;
    }
    setImages(selected);
    setPreviews(selected.map((f) => URL.createObjectURL(f)));
  };

  // ✅ Validation
  const validate = () => {
    const newErrors = {};
    if (!activity.title) newErrors.title = "Title is required.";
    if (!activity.description || activity.description.length < 10)
      newErrors.description = "Description must be at least 10 characters.";
    if (!activity.date) newErrors.date = "Date is required.";
    if (!activity.time) newErrors.time = "Time is required.";
    if (!editingActivity && images.length === 0)
      newErrors.image = "Please upload at least 1 image.";
    if (images.length > 4) newErrors.image = "Maximum 4 images allowed.";
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const formData = new FormData();
    Object.entries(activity).forEach(([key, val]) => formData.append(key, val));
    images.forEach((img) => formData.append("image", img)); // ✅ changed from "images" → "image"

    try {
      if (editingActivity) {
        const res = await axios.put(
          `http://localhost:5000/api/activities/${editingActivity._id}`,
          formData
        );
        onActivityUpdated?.(res.data);
        setEditingActivity(null);

        if (res.data.images && res.data.images.length > 0) {
          const urls = res.data.images.map(
            (_, i) => `http://localhost:5000/api/activities/${res.data._id}/image/${i}`
          );
          setPreviews(urls);
        }
      } else {
        const res = await axios.post("http://localhost:5000/api/activities", formData);
        onActivityAdded?.(res.data);

        if (res.data.images && res.data.images.length > 0) {
          const urls = res.data.images.map(
            (_, i) => `http://localhost:5000/api/activities/${res.data._id}/image/${i}`
          );
          setPreviews(urls);
        }
      }

      // ✅ Call navigation
      onSuccess?.();

      // Reset form
      setActivity({ title: "", description: "", date: "", time: "", location: "" });
      setImages([]);
      setErrors({});
    } catch (err) {
      console.error("Activity Save Error:", err);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-2xl mx-auto p-8 rounded-2xl shadow-lg bg-gray-100 border border-blue-900/30"
    >
      <h2 className="text-2xl font-bold mb-6 text-blue-900 border-b-2 border-yellow-500 pb-2">
        {editingActivity ? "Update Activity" : "Add New Activity"}
      </h2>

      {/* Title */}
      <div className="mb-4">
        <label className="block text-sm font-semibold text-blue-900 mb-2">Title</label>
        <input
          type="text"
          name="title"
          value={activity.title}
          onChange={handleChange}
          placeholder="Enter activity title"
          className="w-full px-4 py-2 border border-blue-900/40 rounded-lg"
        />
        {errors.title && <p className="text-red-600 text-sm">{errors.title}</p>}
      </div>

      {/* Description */}
      <div className="mb-4">
        <label className="block text-sm font-semibold text-blue-900 mb-2">Description</label>
        <textarea
          name="description"
          value={activity.description}
          onChange={handleChange}
          placeholder="Enter a detailed description (min 10 chars)"
          className="w-full px-4 py-2 border border-blue-900/40 rounded-lg"
        />
        {errors.description && <p className="text-red-600 text-sm">{errors.description}</p>}
      </div>

      {/* Date & Time */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
        <div>
          <label className="block text-sm font-semibold text-blue-900 mb-2">Date</label>
          <input
            type="date"
            name="date"
            value={activity.date}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-blue-900/40 rounded-lg"
          />
          {errors.date && <p className="text-red-600 text-sm">{errors.date}</p>}
        </div>
        <div>
          <label className="block text-sm font-semibold text-blue-900 mb-2">Time</label>
          <input
            type="time"
            name="time"
            value={activity.time}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-blue-900/40 rounded-lg"
          />
          {errors.time && <p className="text-red-600 text-sm">{errors.time}</p>}
        </div>
      </div>

      {/* Location */}
      <div className="mb-4">
        <label className="block text-sm font-semibold text-blue-900 mb-2">Location</label>
        <input
          type="text"
          name="location"
          value={activity.location}
          onChange={handleChange}
          placeholder="Enter activity location"
          className="w-full px-4 py-2 border border-blue-900/40 rounded-lg"
        />
      </div>

      {/* Images */}
      <div className="mb-4">
        <label className="block text-sm font-semibold text-blue-900 mb-2">Upload Images (1–4)</label>
        <input
          type="file"
          multiple
          accept="image/*"
          onChange={handleFileChange}
          className="w-full text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 
                     file:rounded-lg file:border-0 file:font-semibold
                     file:bg-blue-900 file:text-white hover:file:bg-blue-800"
        />
        {errors.image && <p className="text-red-600 text-sm">{errors.image}</p>}
      </div>

      {/* Previews */}
      <div className="flex gap-3 mt-3 flex-wrap">
        {previews.map((src, i) => (
          <img
            key={i}
            src={src}
            alt={`preview-${i}`}
            className="h-24 w-24 object-cover rounded-lg border border-blue-900/40 shadow"
            onError={(e) => (e.target.style.display = "none")}
          />
        ))}
      </div>

      {/* Buttons */}
      <div className="flex gap-4 mt-6">
        <button
          type="button"
          onClick={() => navigate("/admin-page")}
          className="w-1/2 px-6 py-3 rounded-lg font-semibold shadow-md
                     bg-gray-400 text-white hover:bg-gray-500"
        >
          Back
        </button>
        <button
          type="submit"
          className="w-1/2 px-6 py-3 rounded-lg font-semibold shadow-md
                     bg-blue-900 text-white hover:bg-blue-800"
        >
          {editingActivity ? "Update Activity" : "Add Activity"}
        </button>
      </div>
    </form>
  );
};

export default ActivityForm;
