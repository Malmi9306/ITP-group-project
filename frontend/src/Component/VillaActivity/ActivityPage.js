import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import ActivityList from "./ActivityList";

export default function ActivitiesPage() {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchActivities = async () => {
    try {
      setLoading(true);
      const res = await axios.get("/");
      setActivities(res.data.Act || []);
    } catch (err) {
      console.error("Error fetching activities:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { 
    fetchActivities(); 
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-blue-800 text-lg font-medium">Loading activities...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-blue-100 to-indigo-100 p-8">
      {/* Back Button */}
      <div className="max-w-7xl mx-auto mb-6">
        <Link 
          to="/admin-page"
          className="inline-flex items-center gap-2 px-6 py-3 bg-white text-blue-800 rounded-xl font-semibold shadow-lg hover:bg-blue-50 transition-all duration-300 border border-blue-200 hover:border-blue-300 hover:shadow-xl"
        >
          <span>←</span>
          Back to Admin Dashboard
        </Link>
      </div>

      {/* Header Section */}
      <div className="max-w-7xl mx-auto">
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl shadow-2xl px-8 py-8 mb-8 text-white">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-center md:text-left mb-6 md:mb-0">
              <h1 className="text-4xl font-bold mb-3">Activities Management</h1>
              <p className="text-blue-100 text-lg opacity-90">
                Create and manage villa activities and experiences
              </p>
            </div>
          </div>
        </div>

        {/* Add Activity Button */}
        <div className="mb-8 text-center">
          <Link 
            to="/admin/activities/new"
            className="inline-flex items-center gap-3 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold py-4 px-8 rounded-xl shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:-translate-y-1"
          >
            <span className="text-xl">➕</span>
            Add New Activity
          </Link>
        </div>

        {/* Activities List */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl border border-blue-200/50 p-8">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-blue-900 mb-2">All Activities</h2>
            <p className="text-blue-700">Manage your villa's activity offerings</p>
          </div>
          
          <ActivityList
            activities={activities}
            onEdit={(act) => {}}
            onDelete={fetchActivities}
          />
        </div>
      </div>
    </div>
  );
}