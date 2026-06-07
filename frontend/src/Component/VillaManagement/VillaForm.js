// ✅ VillaForm.jsx — With Villa & Location Select + Fixed Image Upload (1–4 images) + Strong Validation
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom"; // ⬅️ Import navigation hook

const VillaForm = ({ onVillaAdded, onVillaUpdated, editingVilla, setEditingVilla }) => {
  const [villa, setVilla] = useState({
    name: "",
    location: "",
    price: "",
    description: "",
  });
  const [images, setImages] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate(); // ⬅️ Initialize navigate

  // ✅ Load existing villa details for editing
  useEffect(() => {
    if (editingVilla) {
      setVilla({
        name: editingVilla.name,
        location: editingVilla.location,
        price: editingVilla.price,
        description: editingVilla.description,
      });

      if (editingVilla.images && editingVilla.images.length > 0) {
        const urls = editingVilla.images.map(
          (_, i) => `http://localhost:5000/api/villas/${editingVilla._id}/image/${i}`
        );
        setPreviews(urls);
      } else {
        const urls = [0, 1, 2, 3].map(
          (i) => `http://localhost:5000/api/villas/${editingVilla._id}/image/${i}`
        );
        setPreviews(urls);
      }

      setImages([]);
    }
  }, [editingVilla]);

  const handleChange = (e) => {
    setVilla({ ...villa, [e.target.name]: e.target.value });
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

  const validate = () => {
    const newErrors = {};
    if (!villa.name) newErrors.name = "Please select a villa.";
    if (!villa.location) newErrors.location = "Please select a location.";
    if (!villa.price || Number(villa.price) <= 0)
      newErrors.price = "Price must be greater than 0.";
    if (!villa.description || villa.description.length < 10)
      newErrors.description = "Description must be at least 10 characters.";
    if (!editingVilla && images.length === 0)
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
    Object.entries(villa).forEach(([key, val]) => formData.append(key, val));
    images.forEach((img) => formData.append("images", img));

    try {
      if (editingVilla) {
        const res = await axios.put(
          `http://localhost:5000/api/villas/${editingVilla._id}`,
          formData
        );
        onVillaUpdated(res.data);
        setEditingVilla(null);

        if (res.data.images && res.data.images.length > 0) {
          const urls = res.data.images.map(
            (_, i) => `http://localhost:5000/api/villas/${res.data._id}/image/${i}`
          );
          setPreviews(urls);
        }
      } else {
        const res = await axios.post("http://localhost:5000/api/villas", formData);
        onVillaAdded(res.data);

        if (res.data.images && res.data.images.length > 0) {
          const urls = res.data.images.map(
            (_, i) => `http://localhost:5000/api/villas/${res.data._id}/image/${i}`
          );
          setPreviews(urls);
        }
      }

      setVilla({ name: "", location: "", price: "", description: "" });
      setImages([]);
      setErrors({});
    } catch (err) {
      console.error("Villa Save Error:", err);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-2xl mx-auto p-8 rounded-2xl shadow-lg bg-gray-100 border border-blue-900/30"
    >
      <h2 className="text-2xl font-bold mb-6 text-blue-900 border-b-2 border-yellow-500 pb-2">
        {editingVilla ? "Update Villa" : "Add New Villa"}
      </h2>

      {/* Villa Select */}
      <div className="mb-4">
        <label className="block text-sm font-semibold text-blue-900 mb-2">
          Select Villa
        </label>
        <select
          name="name"
          value={villa.name}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-blue-900/40 rounded-lg focus:ring-2 
                     focus:ring-yellow-500 focus:outline-none bg-white text-gray-700"
        >
          <option value="">-- Choose a villa --</option>
          <option value="Family Bungalow">Family Bungalow</option>
          <option value="Premium Chalet">Premium Chalet</option>
          <option value="Deluxe Chalet">Deluxe Chalet</option>
        </select>
        {errors.name && <p className="text-red-600 text-sm mt-1">{errors.name}</p>}
      </div>

      {/* Location Select */}
      <div className="mb-4">
        <label className="block text-sm font-semibold text-blue-900 mb-2">
          Select Location
        </label>
        <select
          name="location"
          value={villa.location}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-blue-900/40 rounded-lg focus:ring-2 
                     focus:ring-yellow-500 focus:outline-none bg-white text-gray-700"
        >
          <option value="">-- Choose a location --</option>
          <option value="Suriyawewa">Suriyawewa</option>
          <option value="Kurunegala">Kurunegala</option>
        </select>
        {errors.location && <p className="text-red-600 text-sm mt-1">{errors.location}</p>}
      </div>

      {/* Price */}
      <div className="mb-4">
        <label className="block text-sm font-semibold text-blue-900 mb-2">
          Price (Rs.)
        </label>
        <input
          type="number"
          name="price"
          placeholder="Enter price"
          min="1"
          value={villa.price}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-blue-900/40 rounded-lg focus:ring-2 
                     focus:ring-yellow-500 focus:outline-none bg-white text-gray-700"
        />
        {errors.price && <p className="text-red-600 text-sm mt-1">{errors.price}</p>}
      </div>

      {/* Description */}
      <div className="mb-4">
        <label className="block text-sm font-semibold text-blue-900 mb-2">
          Description
        </label>
        <textarea
          name="description"
          placeholder="Enter a detailed description (at least 10 characters)"
          value={villa.description}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-blue-900/40 rounded-lg focus:ring-2 
                     focus:ring-yellow-500 focus:outline-none bg-white text-gray-700"
        ></textarea>
        {errors.description && (
          <p className="text-red-600 text-sm mt-1">{errors.description}</p>
        )}
      </div>

      {/* File Upload */}
      <div className="mb-4">
        <label className="block text-sm font-semibold text-blue-900 mb-2">
          Upload Images (1–4)
        </label>
        <input
          type="file"
          multiple
          accept="image/*"
          onChange={handleFileChange}
          className="w-full text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 
                     file:rounded-lg file:border-0 file:text-sm file:font-semibold
                     file:bg-blue-900 file:text-white hover:file:bg-blue-800"
        />
        {errors.image && <p className="text-red-600 text-sm">{errors.image}</p>}
      </div>

      {/* Preview Thumbnails */}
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

      {/* Back + Submit Buttons */}
      <div className="flex gap-4 mt-6">
        <button
          type="button"
          onClick={() => navigate("/admin-page")} 
          className="w-1/2 px-6 py-3 rounded-lg font-semibold shadow-md
                     bg-gray-400 text-white hover:bg-gray-500 
                     focus:ring-2 focus:ring-yellow-500 focus:outline-none"
        >
          Back
        </button>
        <button
          type="submit"
          className="w-1/2 px-6 py-3 rounded-lg font-semibold shadow-md
                     bg-blue-900 text-white hover:bg-blue-800 
                     focus:ring-2 focus:ring-yellow-500 focus:outline-none"
        >
          {editingVilla ? "Update Villa" : "Add Villa"}
        </button>
      </div>
    </form>
  );
};

export default VillaForm;
