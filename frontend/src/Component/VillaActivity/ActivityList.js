import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

export default function ActivityList() {
  const [activities, setActivities] = useState([]);

  useEffect(() => {
    const fetchActivities = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/activities");
        setActivities(res.data.Act || []); // ✅ Fix here
      } catch (err) {
        console.error("Error fetching activities:", err);
      }
    };
    fetchActivities();
  }, []);

  if (!Array.isArray(activities) || activities.length === 0) {
    return (
      <div className="border border-dashed border-gray-300 rounded-xl p-10 text-center bg-white">
        <h3 className="text-lg font-semibold text-gray-800">No activities yet</h3>
        <p className="text-gray-600 mt-1">Create one to get started.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-10">
      {activities.map((act) => (
        <ActivityTile key={act._id} act={act} />
      ))}
    </div>
  );
}

function ActivityTile({ act }) {
  const navigate = useNavigate();
  const gotoDetail = () => navigate(`/admin/activities/${act._id}`);

  const src = act?.image
    ? `http://localhost:5000/uploads/${act.image}`
    : "https://via.placeholder.com/300x200?text=No+Image";

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={gotoDetail}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && gotoDetail()}
      className="group relative overflow-hidden rounded-xl bg-white shadow-sm cursor-pointer"
    >
      <div className="relative w-full h-[420px] md:h-[520px]">
        <img
          src={src}
          alt={act?.title || "Activity"}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-x-0 bottom-6 flex justify-center">
          <Link
            to={`/admin/activities/${act._id}`}
            onClick={(e) => e.stopPropagation()}
            className="px-5 py-2 bg-white/90 border rounded-md shadow-sm hover:bg-white hover:shadow transition"
          >
            {act?.title || "View Details"} »
          </Link>
        </div>
      </div>
    </div>
  );
}
