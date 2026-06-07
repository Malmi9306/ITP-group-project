import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-hot-toast";

const URL = "http://localhost:5000/crops";

const fetchHandler = async () => {
  const response = await axios.get(URL);
  return response.data;
};

function Crops() {
  const [crops, setCrops] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const loadCrops = () => {
    setLoading(true);
    fetchHandler()
      .then((data) => {
        setCrops(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching crops:", err);
        setLoading(false);
      });
  };

  const deleteCrop = async (id) => {
    try {
      await axios.delete(`${URL}/${id}`);
      toast.success("Crop deleted successfully");
      loadCrops();
    } catch (err) {
      console.error("Delete failed:", err);
      toast.error("Failed to delete crop");
    }
  };

  useEffect(() => {
    loadCrops();
  }, []);

  if (loading)
    return (
      <p className="text-center mt-10 text-[#3E7D55] font-medium">
        Loading crop data...
      </p>
    );

  return (
    <div
      className="min-h-screen w-full p-10 font-sans"
      style={{ backgroundColor: "#E6F4EA" }}
    >
      <div className="bg-white/80 rounded-2xl shadow-xl backdrop-blur-md border border-white/30 mt-12 p-6">
        <div className="flex flex-row justify-between items-center mb-5 mt-2">
          <p className="text-xl font-bold text-[#1F4D3A] flex items-center gap-2">
            🌾 Crop Details
          </p>
          <button
            className="bg-[#4CAF50] hover:bg-[#3E7D55] w-[150px] text-white px-4 py-2 rounded-md font-semibold flex items-center gap-1 transition disabled:opacity-70"
            onClick={() => navigate("/addcrop")}
          >
            ➕ Add Crop
          </button>
        </div>

        {crops.length > 0 ? (
          <table className="w-full border-collapse overflow-hidden rounded-lg">
            <thead>
              <tr className="bg-[#3E7D55] text-white text-sm">
                <th className="px-4 py-3">Crop Name</th>
                <th className="px-4 py-3">Area of Cultivation</th>
                <th className="px-4 py-3">Sowing Date</th>
                <th className="px-4 py-3">Expected Harvest</th>
                <th className="px-4 py-3">Info (English)</th>
                <th className="px-4 py-3">Info (සිංහල)</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {crops.map((crop) => (
                <tr
                  key={crop._id}
                  className="hover:bg-[#DCEFE4] cursor-pointer transition text-center text-sm"
                >
                  <td className="px-4 py-3 font-medium text-[#1F4D3A]">
                    {crop.crop_Type} - {crop.crop_Variety}
                  </td>
                  <td className="px-4 py-3 text-[#3E7D55]">
                    {crop.Area_of_Cultivation}
                  </td>
                  <td className="px-4 py-3 text-[#3E7D55]">
                    {crop.Sowing_Date
                      ? new Date(crop.Sowing_Date).toLocaleDateString()
                      : "N/A"}
                  </td>
                  <td className="px-4 py-3 text-[#3E7D55]">
                    {crop.Expected_Harvest_Date
                      ? new Date(
                          crop.Expected_Harvest_Date
                        ).toLocaleDateString()
                      : "N/A"}
                  </td>
                  <td className="px-4 py-3 text-[#1F4D3A]">
                    {crop.cropInfoEnglish || "No detailed info found."}
                  </td>
                  <td className="px-4 py-3 text-[#1F4D3A]">
                    {crop.cropInfoSinhala || "No detailed info found."}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2 justify-center">
                      <button
                        className="bg-[#FFD54F] hover:bg-[#FFC107] text-[#1F4D3A] px-4 py-1.5 rounded-md text-sm font-semibold transition"
                        onClick={() => navigate(`/updatecrop/${crop._id}`)}
                      >
                        Update
                      </button>
                      <button
                        className="bg-[#E53935] hover:bg-[#C62828] text-white px-4 py-1.5 rounded-md text-sm font-semibold transition"
                        onClick={() => deleteCrop(crop._id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="text-center mt-10 text-[#3E7D55] font-medium">
            No crop records found.
          </p>
        )}
      </div>

      <button
        className="fixed bottom-6 right-6 w-14 h-14 bg-[#4CAF50] hover:bg-[#3E7D55] text-white text-2xl rounded-full shadow-xl flex items-center justify-center transition-transform transform hover:scale-110"
        onClick={() => navigate("/cropadvisor")}
      >
        💬
      </button>
    </div>
  );
}

export default Crops;
