// AddBookingForm.jsx — Advanced UI (Dark Blue 60-30-10)
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

const AddBookingForm = () => {
  const navigate = useNavigate();
  const query = new URLSearchParams(useLocation().search);
  const villaName = query.get("villa") || "";
  const prefillDate = query.get("date") || "";

  // Map of villaName to villaId — ensure IDs match your MongoDB
  const villaMap = {
    "Family Bungalow": "652f1ab0efb902d98c6a7d3a",
    "Premium Chalet": "652f1ae2efb902d98c6a7d3b",
    "Deluxe Chalet": "652f1b11efb902d98c6a7d3c",
  };

  const [formData, setFormData] = useState({
    villaName: villaName,
    villaId: villaMap[villaName] || "",
    customerName: "",
    startDate: prefillDate,
    endDate: prefillDate,
    notes: "",
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.villaId) {
      alert("Invalid villa selected.");
      return;
    }

    setSaving(true);
    setError("");
    axios
      .post("http://localhost:5000/api/bookings", formData)
      .then(() => navigate("/admin/booking-calendar"))
      .catch((err) => {
        console.error("Booking Error:", err.response?.data || err.message);
        setError("Booking failed. Please check the details.");
      })
      .finally(() => setSaving(false));
  };

  return (
    <div className="min-h-[70vh] flex items-start justify-center py-10">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-2xl rounded-2xl bg-white/90 backdrop-blur 
                   shadow-2xl border border-blue-900/10"
      >
        {/* Header */}
        <div className="rounded-t-2xl p-6 bg-gradient-to-r from-blue-950 via-blue-900 to-blue-700 text-white">
          <h2 className="text-2xl font-bold">Add Booking</h2>
          <p className="text-sm text-white/80">
            Enter booking details for the selected villa.
          </p>
          <div className="mt-3 h-1 w-20 bg-yellow-500 rounded-full"></div>
        </div>

        {/* Body */}
        <div className="p-6">
          {error && (
            <div className="mb-4 rounded-lg bg-red-50 border border-red-200 text-red-700 px-4 py-3">
              {error}
            </div>
          )}

          {/* Villa (readonly) */}
          <div className="mb-5">
            <label className="block text-sm font-semibold text-blue-900 mb-2">
              Villa
            </label>
            <input
              name="villaName"
              value={formData.villaName}
              readOnly
              className="w-full rounded-lg bg-gray-100 text-gray-700 border border-blue-900/20 px-4 py-3 shadow-inner"
            />
          </div>

          {/* Customer */}
          <div className="mb-5">
            <label className="block text-sm font-semibold text-blue-900 mb-2">
              Customer Name
            </label>
            <input
              name="customerName"
              placeholder="Enter customer name"
              value={formData.customerName}
              onChange={handleChange}
              required
              className="w-full rounded-lg bg-white text-gray-800 border border-blue-900/30 px-4 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />
          </div>

          {/* Dates */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
            <div>
              <label className="block text-sm font-semibold text-blue-900 mb-2">
                Start Date
              </label>
              <input
                type="date"
                name="startDate"
                value={formData.startDate}
                onChange={handleChange}
                required
                className="w-full rounded-lg bg-white text-gray-800 border border-blue-900/30 px-4 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-500"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-blue-900 mb-2">
                End Date
              </label>
              <input
                type="date"
                name="endDate"
                value={formData.endDate}
                onChange={handleChange}
                required
                className="w-full rounded-lg bg-white text-gray-800 border border-blue-900/30 px-4 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-500"
              />
            </div>
          </div>

          {/* Notes */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-blue-900 mb-2">
              Notes
            </label>
            <textarea
              name="notes"
              placeholder="Notes (optional)"
              value={formData.notes}
              onChange={handleChange}
              className="w-full rounded-lg bg-white text-gray-800 border border-blue-900/30 px-4 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />
          </div>

          {/* Save button */}
          <button
            type="submit"
            disabled={saving}
            className="w-full bg-blue-900 hover:bg-blue-800 text-white px-6 py-3 rounded-lg font-semibold shadow-md focus:outline-none focus:ring-2 focus:ring-yellow-500 disabled:opacity-60"
          >
            {saving ? "Saving..." : "Save Booking"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddBookingForm;
