import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

export default function UserActivityList() {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchActivities = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/activities");
        setActivities(res.data.Act || []);
      } catch (err) {
        console.error("Error fetching activities:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchActivities();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-blue-800 text-lg font-medium">Loading activities...</p>
        </div>
      </div>
    );
  }

  if (!Array.isArray(activities) || activities.length === 0) {
    return (
      <>
        {/* Navbar */}
        <nav className="fixed top-0 w-full z-50 bg-[#0a2540]/80 backdrop-blur-sm border-b border-white/10">
          <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
            <div className="text-[#e3b341] text-2xl font-bold tracking-wide">
              Na Sewana
            </div>
            <ul className="flex gap-6 text-white font-medium">
              <li>
                <Link to="/villa-home" className="hover:text-[#e3b341] cursor-pointer transition">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/villa-activities" className="hover:text-[#e3b341] cursor-pointer transition">
                  Villa Activity
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#e3b341] cursor-pointer transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-[#e3b341] cursor-pointer transition">
                  LogOut
                </Link>
              </li>
            </ul>
          </div>
        </nav>

        {/* Main Content */}
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100 pt-20">
          <div className="text-center bg-white shadow-2xl rounded-2xl p-10 max-w-md border border-blue-200">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">📋</span>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">No activities available</h3>
            <p className="text-gray-600 mb-6">Please check back later for new activities.</p>
            {/* <button
              onClick={() => navigate("/villa-home")}
              className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg font-medium hover:from-blue-700 hover:to-blue-800 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              ← Back to Home
            </button> */}
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-[#0a2540]/80 backdrop-blur-sm border-b border-white/10">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
          <div className="text-[#e3b341] text-2xl font-bold tracking-wide">
            Na Sewana
          </div>
          <ul className="flex gap-6 text-white font-medium">
            <li>
              <Link to="/villa-home" className="hover:text-[#e3b341] cursor-pointer transition">
                Home
              </Link>
            </li>
            <li>
              <Link to="/villa-activities" className="hover:text-[#e3b341] cursor-pointer transition">
                Villa Activity
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-[#e3b341] cursor-pointer transition">
                About Us
              </Link>
            </li>
            <li>
              <Link to="/login" className="hover:text-[#e3b341] cursor-pointer transition">
                LogOut
              </Link>
            </li>
          </ul>
        </div>
      </nav>

      {/* Main Content */}
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-blue-100 to-indigo-100 pt-24 pb-12 px-6">
        {/* Header Section */}
        <div className="max-w-6xl mx-auto text-center mb-12">
          <div className="inline-block bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-4 rounded-2xl shadow-2xl mb-6">
            <h1 className="text-4xl font-bold mb-2 text-white">Villa Activities</h1>
            <p className="text-blue-100 opacity-90 text-lg">
              Discover amazing experiences at our villa
            </p>
          </div>
          
          {/* Back Button */}
          <div className="mb-8">
            {/* <button
              onClick={() => navigate("/villa-home")}
              className="px-6 py-3 bg-white text-blue-600 rounded-xl font-semibold hover:bg-blue-50 transition-all duration-300 shadow-lg hover:shadow-xl border border-blue-200"
            >
              ← Back to Home
            </button> */}
          </div>
        </div>

        {/* Activities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {activities.map((act) => (
            <ActivityCard key={act._id} act={act} />
          ))}
        </div>
      </div>
    </>
  );
}

function ActivityCard({ act }) {
  const navigate = useNavigate();
  const gotoDetail = () => navigate(`/villa-activities/${act._id}`);

  const src = act?.image
    ? `http://localhost:5000/uploads/${act.image}`
    : "https://via.placeholder.com/400x250/0a2540/ffffff?text=No+Image";

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={gotoDetail}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && gotoDetail()}
      className="group relative overflow-hidden rounded-2xl bg-white cursor-pointer shadow-xl hover:shadow-2xl transition-all duration-500 border border-blue-200"
    >
      {/* Image Container */}
      <div className="h-64 w-full overflow-hidden relative">
        <img
          src={src}
          alt={act?.title || "Activity"}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        
        {/* Quick View Badge */}
        <div className="absolute top-4 right-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          Quick View
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-700 transition-colors duration-300">
          {act.title}
        </h3>
        <p className="text-gray-600 mb-4 line-clamp-2 leading-relaxed">
          {act.description || "No description provided."}
        </p>
        
        {/* Action Button */}
        <div className="flex justify-between items-center">
          <Link
            to={`/villa-activities/${act._id}`}
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-2 rounded-lg font-semibold hover:from-blue-700 hover:to-blue-800 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            View Details
            <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
          </Link>
        </div>
      </div>

      {/* Hover Effect Border */}
      <div className="absolute inset-0 border-2 border-transparent group-hover:border-blue-500/30 rounded-2xl transition-all duration-500 pointer-events-none"></div>
    </div>
  );
}