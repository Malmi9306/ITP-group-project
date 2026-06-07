import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import ActivityForm from "./ActivityForm";

export default function EditActivityPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOne = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/activities/${id}`
        );
        setSelected(res.data.Act); // backend returns { Act: {...} }
      } catch (err) {
        console.error("Error fetching activity:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchOne();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-blue-800 text-lg font-medium">Loading activity...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-blue-100 to-indigo-100 p-8">
      {/* Back Button */}
      <div className="max-w-4xl mx-auto mb-6">
        <button
          onClick={() => navigate("/admin/activities")}
          className="inline-flex items-center gap-2 px-6 py-3 bg-white text-blue-800 rounded-xl font-semibold shadow-lg hover:bg-blue-50 transition-all duration-300 border border-blue-200 hover:border-blue-300 hover:shadow-xl"
        >
          <span>←</span>
          Back to Activities
        </button>
      </div>

      {/* Header Section */}
      <div className="max-w-4xl mx-auto">
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl shadow-2xl px-8 py-8 mb-8 text-white text-center">
          {/* <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">✏️</span>
          </div> */}
          <h1 className="text-4xl font-bold mb-3 text-white">Edit Activity</h1>
          <p className="text-blue-100 text-lg opacity-90">
            Update activity details and information
          </p>
          {selected && (
            <div className="mt-4 bg-white/20 backdrop-blur-sm rounded-xl p-3 border border-white/30 inline-block">
              <p className="text-white font-medium">
                Editing: <span className="font-bold">{selected.title}</span>
              </p>
            </div>
          )}
        </div>

        {/* Activity Form */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl border border-blue-200/50 p-8">
          {selected && (
            <ActivityForm
              editingActivity={selected}
              setEditingActivity={setSelected}
              onSuccess={() => navigate("/admin/activities")}
            />
          )}
        </div>
      </div>
    </div>
  );
}