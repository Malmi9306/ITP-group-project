"use client";

import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";

export default function UserActivityDetailPage() {
  const { id } = useParams();
  const [act, setAct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOne = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/activities/${id}`);
        setAct(res.data.Act); // backend should return { Act: {...} }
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
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center">
        <p className="text-gray-600 text-lg">Loading activity...</p>
      </div>
    );
  }

  if (!act) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center">
        <div className="bg-white p-6 rounded-xl shadow-md text-center">
          <h3 className="text-xl font-semibold text-gray-900">Activity not found</h3>
          <p className="text-gray-600 mt-2">
            The activity you’re looking for doesn’t exist or has been removed.
          </p>
          <Link
            to="/villa-activities"
            className="mt-4 inline-block px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Back to Activities
          </Link>
        </div>
      </div>
    );
  }

  const dateStr = act.date ? new Date(act.date).toDateString() : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      <div className="max-w-4xl mx-auto px-4 py-10">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Header */}
          <div className="px-8 pt-8 pb-6 flex items-center justify-between">
            <h1 className="text-3xl font-bold text-gray-900">{act.title}</h1>
            <Link
              to="/villa-activities"
              className="px-4 py-2 border border-gray-200 rounded-lg text-gray-700 hover:bg-gray-50 transition"
            >
              ← Back
            </Link>
          </div>

          {/* Image */}
          {act.image && (
            <div className="px-8 pb-8">
              <img
                src={`http://localhost:5000/uploads/${act.image}`}
                alt={act.title}
                className="w-full h-80 object-cover rounded-xl shadow-md"
              />
            </div>
          )}

          {/* Content */}
          <div className="px-8 pb-8 space-y-6">
            {act.description && (
              <p className="text-gray-700 text-lg leading-relaxed">{act.description}</p>
            )}

            {(dateStr || act.time || act.location) && (
              <div className="border-t border-gray-200 pt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                {(dateStr || act.time) && (
                  <div className="flex items-center gap-3 p-4 bg-blue-50 rounded-xl">
                    <span className="text-blue-600 font-medium">📅 Date & Time:</span>
                    <span className="text-gray-700">
                      {dateStr} {act.time ? `at ${act.time}` : ""}
                    </span>
                  </div>
                )}

                {act.location && (
                  <div className="flex items-center gap-3 p-4 bg-emerald-50 rounded-xl">
                    <span className="text-emerald-600 font-medium">📍 Location:</span>
                    <span className="text-gray-700">{act.location}</span>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
