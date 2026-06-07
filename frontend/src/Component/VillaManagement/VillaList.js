import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const VillaList = ({ villas, setVillas }) => {
  const navigate = useNavigate();
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);
  const [showSuccessMessage, setShowSuccessMessage] = useState("");
  const [showErrorMessage, setShowErrorMessage] = useState("");

  const showMessage = (message, type = "success") => {
    if (type === "success") {
      setShowSuccessMessage(message);
      setTimeout(() => setShowSuccessMessage(""), 3000);
    } else {
      setShowErrorMessage(message);
      setTimeout(() => setShowErrorMessage(""), 3000);
    }
  };

  const handleDelete = async (id, name) => {
    try {
      await axios.delete(`http://localhost:5000/api/villas/${id}`);
      setVillas(villas.filter((villa) => villa._id !== id));
      setShowDeleteConfirm(null);
      showMessage(`Villa "${name}" deleted successfully!`, "success");
    } catch (err) {
      console.error("Delete Error:", err.response?.data || err.message);
      showMessage("Failed to delete villa. Please try again.", "error");
    }
  };

  const handleEdit = (villa) => {
    showMessage(`Editing villa: ${villa.name}`, "success");
    navigate(`/admin/villas/edit/${villa._id}`);
  };

  return (
    <>
      {/* Success Message Popup */}
      {showSuccessMessage && (
        <div className="fixed top-4 right-4 z-50 animate-fade-in">
          <div className="bg-green-500 text-white px-6 py-3 rounded-lg shadow-2xl border border-green-600 flex items-center gap-3">
            <span className="text-lg">✅</span>
            <span className="font-semibold">{showSuccessMessage}</span>
          </div>
        </div>
      )}

      {/* Error Message Popup */}
      {showErrorMessage && (
        <div className="fixed top-4 right-4 z-50 animate-fade-in">
          <div className="bg-red-500 text-white px-6 py-3 rounded-lg shadow-2xl border border-red-600 flex items-center gap-3">
            <span className="text-lg">❌</span>
            <span className="font-semibold">{showErrorMessage}</span>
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
                Are you sure you want to delete{" "}
                <span className="font-semibold text-red-600">
                  "{showDeleteConfirm.name}"
                </span>
                ? This action cannot be undone.
              </p>
            </div>
            <div className="flex gap-4 justify-center">
              <button
                onClick={() => setShowDeleteConfirm(null)}
                className="px-6 py-3 bg-gray-500 text-white rounded-lg font-semibold hover:bg-gray-600 transition-all duration-200 shadow-lg"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(showDeleteConfirm.id, showDeleteConfirm.name)}
                className="px-6 py-3 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition-all duration-200 shadow-lg"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Villas Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {villas.map((villa) => (
          <div
            key={villa._id}
            className="bg-white border border-blue-200 shadow-xl rounded-2xl p-6 transition-all duration-300 hover:shadow-2xl hover:border-blue-300"
          >
            {/* Heading */}
            <h3 className="text-2xl font-bold text-blue-900 mb-4 border-b-2 border-yellow-500 pb-2">
              {villa.name}
            </h3>

            {/* Details */}
            <div className="space-y-2 text-gray-700 mb-4">
              <p className="flex items-center gap-2">
                <span className="font-semibold text-blue-900">📍 Location:</span>
                <span>{villa.location}</span>
              </p>
              <p className="flex items-center gap-2">
                <span className="font-semibold text-blue-900">💰 Price:</span>
                <span className="text-green-600 font-bold">Rs. {villa.price?.toLocaleString()}</span>
              </p>
              <p>
                <span className="font-semibold text-blue-900">📝 Description:</span>
                <span className="ml-2">{villa.description}</span>
              </p>
            </div>

            {/* Images */}
            <div className="mb-4">
              <h4 className="font-semibold text-blue-900 mb-2">📸 Images:</h4>
              <div className="grid grid-cols-2 gap-3">
                {villa.images && villa.images.length > 0 ? (
                  villa.images.map((_, i) => (
                    <img
                      key={i}
                      src={`http://localhost:5000/api/villas/${villa._id}/image/${i}`}
                      alt={`Villa ${villa.name} - ${i + 1}`}
                      className="h-32 w-full object-cover rounded-xl border border-blue-200 shadow-md hover:shadow-lg transition-all duration-300"
                      onError={(e) => {
                        e.target.style.display = "none";
                        // Show message if all images fail to load
                        const parent = e.target.parentElement;
                        const visibleImages = parent.querySelectorAll('img:not([style*="display: none"])');
                        if (visibleImages.length === 0) {
                          parent.innerHTML = '<p class="text-gray-500 italic col-span-2 text-center py-4">No images available</p>';
                        }
                      }}
                    />
                  ))
                ) : (
                  <p className="text-gray-500 italic col-span-2 text-center py-4 bg-gray-50 rounded-lg">
                    No images available
                  </p>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-4 border-t border-gray-200">
              <button
                onClick={() => handleEdit(villa)}
                className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-4 py-3 font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
              >
                <span>✏️</span>
                Edit
              </button>
              <button
                onClick={() => setShowDeleteConfirm({ id: villa._id, name: villa.name })}
                className="flex-1 border-2 border-red-300 text-red-600 hover:bg-red-50 px-4 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
              >
                <span>🗑️</span>
                Delete
              </button>
            </div>
          </div>
        ))}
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

export default VillaList;