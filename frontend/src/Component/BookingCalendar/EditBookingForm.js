import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

const EditBookingForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [showSuccess, setShowSuccess] = useState("");
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showUpdateConfirm, setShowUpdateConfirm] = useState(false);

  const showMessage = (message, type = "success") => {
    if (type === "success") {
      setShowSuccess(message);
      setTimeout(() => setShowSuccess(""), 3000);
    } else {
      setError(message);
      setTimeout(() => setError(""), 3000);
    }
  };

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/bookings/${id}`)
      .then((res) => setFormData(res.data))
      .catch(() => showMessage("Booking not found", "error"))
      .finally(() => setLoading(false));
  }, [id]);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleUpdate = () => {
    setSaving(true);
    axios
      .put(`http://localhost:5000/api/bookings/${id}`, formData)
      .then(() => {
        showMessage("Booking updated successfully!", "success");
        setTimeout(() => navigate("/admin/booking-calendar"), 1000);
      })
      .catch(() => showMessage("Update failed. Please try again.", "error"))
      .finally(() => {
        setSaving(false);
        setShowUpdateConfirm(false);
      });
  };

  const handleDelete = () => {
    setSaving(true);
    axios
      .delete(`http://localhost:5000/api/bookings/${id}`)
      .then(() => {
        showMessage("Booking deleted successfully!", "success");
        setTimeout(() => navigate("/admin/booking-calendar"), 1000);
      })
      .catch(() => showMessage("Delete failed. Please try again.", "error"))
      .finally(() => {
        setSaving(false);
        setShowDeleteConfirm(false);
      });
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p className="text-blue-800 text-lg font-medium">Loading booking details...</p>
      </div>
    </div>
  );

  if (!formData) return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100">
      <div className="text-center bg-white rounded-2xl shadow-2xl p-8 max-w-md border border-red-200">
        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-2xl text-red-600">❌</span>
        </div>
        <h3 className="text-xl font-bold text-gray-800 mb-2">Booking Not Found</h3>
        <p className="text-gray-600 mb-6">The requested booking could not be loaded.</p>
        <button
          onClick={() => navigate("/admin/booking-calendar")}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-200"
        >
          Back to Calendar
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Success Message Popup */}
      {showSuccess && (
        <div className="fixed top-4 right-4 z-50 animate-fade-in">
          <div className="bg-green-500 text-white px-6 py-3 rounded-lg shadow-2xl border border-green-600 flex items-center gap-3">
            <span className="text-lg">✅</span>
            <span className="font-semibold">{showSuccess}</span>
          </div>
        </div>
      )}

      {/* Error Message Popup */}
      {error && (
        <div className="fixed top-4 right-4 z-50 animate-fade-in">
          <div className="bg-red-500 text-white px-6 py-3 rounded-lg shadow-2xl border border-red-600 flex items-center gap-3">
            <span className="text-lg">❌</span>
            <span className="font-semibold">{error}</span>
          </div>
        </div>
      )}

      {/* Update Confirmation Popup */}
      {showUpdateConfirm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in">
          <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md mx-4 border border-blue-200">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl text-blue-600">📝</span>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                Confirm Update
              </h3>
              <p className="text-gray-600">
                Are you sure you want to update the booking for{" "}
                <span className="font-semibold text-blue-600">
                  {formData.customerName}
                </span>
                ?
              </p>
            </div>
            <div className="flex gap-4 justify-center">
              <button
                onClick={() => setShowUpdateConfirm(false)}
                className="px-6 py-3 bg-gray-500 text-white rounded-lg font-semibold hover:bg-gray-600 transition-all duration-200 shadow-lg"
              >
                Cancel
              </button>
              <button
                onClick={handleUpdate}
                disabled={saving}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-all duration-200 shadow-lg disabled:opacity-60"
              >
                {saving ? "Updating..." : "Update"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Popup */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in">
          <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md mx-4 border border-red-200">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl text-red-600">⚠️</span>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                Confirm Deletion
              </h3>
              <p className="text-gray-600">
                Are you sure you want to delete the booking for{" "}
                <span className="font-semibold text-red-600">
                  {formData.customerName}
                </span>
                ? This action cannot be undone.
              </p>
            </div>
            <div className="flex gap-4 justify-center">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="px-6 py-3 bg-gray-500 text-white rounded-lg font-semibold hover:bg-gray-600 transition-all duration-200 shadow-lg"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                disabled={saving}
                className="px-6 py-3 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition-all duration-200 shadow-lg disabled:opacity-60"
              >
                {saving ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Form */}
      <div className="min-h-screen flex items-start justify-center py-10 bg-gradient-to-br from-blue-50 to-blue-100">
        <div
          className="w-full max-w-2xl rounded-2xl bg-white/90 backdrop-blur 
                     shadow-2xl border border-blue-900/10 mx-4"
        >
          {/* Header */}
          <div className="rounded-t-2xl p-6 bg-gradient-to-r from-blue-950 via-blue-900 to-blue-700 text-white">
            <h2 className="text-2xl font-bold">Edit Booking</h2>
            <p className="text-sm text-white/80">
              Update customer details and stay dates.
            </p>
            <div className="mt-3 h-1 w-20 bg-yellow-500 rounded-full"></div>
          </div>

          {/* Body */}
          <div className="p-6">
            {/* Villa name (readonly) */}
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

            {/* Customer name */}
            <div className="mb-5">
              <label className="block text-sm font-semibold text-blue-900 mb-2">
                Customer Name
              </label>
              <input
                name="customerName"
                value={formData.customerName}
                onChange={handleChange}
                placeholder="Enter customer name"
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
                  value={formData.startDate.split("T")[0]}
                  onChange={handleChange}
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
                  value={formData.endDate.split("T")[0]}
                  onChange={handleChange}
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
                rows="4"
                value={formData.notes}
                onChange={handleChange}
                placeholder="Additional booking notes..."
                className="w-full rounded-lg bg-white text-gray-800 border border-blue-900/30 px-4 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-500"
              />
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button
                onClick={() => setShowUpdateConfirm(true)}
                disabled={saving}
                className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-5 py-3 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-60 flex items-center justify-center gap-2"
              >
                <span>💾</span>
                {saving ? "Saving..." : "Update Booking"}
              </button>
              <button
                onClick={() => setShowDeleteConfirm(true)}
                disabled={saving}
                className="flex-1 border-2 border-red-300 text-red-600 hover:bg-red-50 px-5 py-3 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-60 flex items-center justify-center gap-2"
              >
                <span>🗑️</span>
                Delete Booking
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Add custom animations */}
      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
      `}</style>
    </>
  );
};

export default EditBookingForm;