import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";

function UpdateCrop() {
  const [inputs, setInputs] = useState(null);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    const fetchHandler = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/crops/${id}`);
        setInputs(response.data);
      } catch (error) {
        console.error("Error fetching crop:", error);
        toast.error("Failed to fetch crop");
      }
    };
    fetchHandler();
  }, [id]);

  const validate = () => {
    const newErrors = {};
    const stringRegex = /^[A-Za-z\s]+$/;

    if (!inputs.crop_Type?.trim()) {
      newErrors.crop_Type = "Crop type is required";
    } else if (!stringRegex.test(inputs.crop_Type)) {
      newErrors.crop_Type = "Crop type must contain only letters";
    }

    if (!inputs.crop_Variety?.trim()) {
      newErrors.crop_Variety = "Crop variety is required";
    } else if (!stringRegex.test(inputs.crop_Variety)) {
      newErrors.crop_Variety = "Crop variety must contain only letters";
    }

    if (!inputs.Area_of_Cultivation?.trim()) {
      newErrors.Area_of_Cultivation = "Area of cultivation is required";
    } else if (!/^[0-9]+$/.test(inputs.Area_of_Cultivation)) {
      newErrors.Area_of_Cultivation = "Area must contain only numbers";
    }

    if (!inputs.Sowing_Date) newErrors.Sowing_Date = "Sowing date is required";
    if (!inputs.Expected_Harvest_Date)
      newErrors.Expected_Harvest_Date = "Harvest date is required";

    if (inputs.Sowing_Date && inputs.Expected_Harvest_Date) {
      if (
        new Date(inputs.Expected_Harvest_Date) <= new Date(inputs.Sowing_Date)
      ) {
        newErrors.Expected_Harvest_Date =
          "Harvest date must be after sowing date";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setInputs((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const sendRequest = async () => {
    await axios.put(`http://localhost:5000/crops/${id}`, {
      crop_Type: inputs.crop_Type,
      crop_Variety: inputs.crop_Variety,
      Area_of_Cultivation: inputs.Area_of_Cultivation,
      Sowing_Date: inputs.Sowing_Date,
      Expected_Harvest_Date: inputs.Expected_Harvest_Date,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    await sendRequest();
    toast.success("Crop updated successfully");
    navigate("/cropdetails");
  };

  if (!inputs) {
    return (
      <p className="text-center text-[#3E7D55] text-lg pt-10">
        Loading crop data...
      </p>
    );
  }

  return (
    <div
      className="min-h-screen flex justify-center items-start p-10"
      style={{ backgroundColor: "#E6F4EA" }}
    >
      <div className="w-full max-w-lg mt-16 p-8 rounded-2xl bg-white/80 border border-white/30 shadow-2xl backdrop-blur-md">
        <h1 className="text-2xl font-bold text-[#1F4D3A] text-center mb-6">
          🌱 Update Crop
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="font-semibold text-[#3E7D55] text-sm mb-1 block">
              Crop Type
            </label>
            <input
              type="text"
              name="crop_Type"
              onChange={handleChange}
              value={inputs.crop_Type || ""}
              className="w-full px-4 py-2 rounded-lg border border-[#3E7D55] focus:border-[#4CAF50] focus:ring-2 focus:ring-[#4CAF50] outline-none bg-white"
            />
            {errors.crop_Type && (
              <p className="text-[#E53935] text-sm mt-1">{errors.crop_Type}</p>
            )}
          </div>

          <div>
            <label className="font-semibold text-[#3E7D55] text-sm mb-1 block">
              Crop Variety
            </label>
            <input
              type="text"
              name="crop_Variety"
              onChange={handleChange}
              value={inputs.crop_Variety || ""}
              className="w-full px-4 py-2 rounded-lg border border-[#3E7D55] focus:border-[#4CAF50] focus:ring-2 focus:ring-[#4CAF50] outline-none bg-white"
            />
            {errors.crop_Variety && (
              <p className="text-[#E53935] text-sm mt-1">
                {errors.crop_Variety}
              </p>
            )}
          </div>

          <div>
            <label className="font-semibold text-[#3E7D55] text-sm mb-1 block">
              Area of Cultivation
            </label>
            <input
              type="text"
              name="Area_of_Cultivation"
              onChange={handleChange}
              value={inputs.Area_of_Cultivation || ""}
              className="w-full px-4 py-2 rounded-lg border border-[#3E7D55] focus:border-[#4CAF50] focus:ring-2 focus:ring-[#4CAF50] outline-none bg-white"
            />
            {errors.Area_of_Cultivation && (
              <p className="text-[#E53935] text-sm mt-1">
                {errors.Area_of_Cultivation}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="font-semibold text-[#3E7D55] text-sm mb-1 block">
                Sowing Date
              </label>
              <input
                type="date"
                name="Sowing_Date"
                onChange={handleChange}
                value={
                  inputs.Sowing_Date ? inputs.Sowing_Date.substring(0, 10) : ""
                }
                className="w-full px-4 py-2 rounded-lg border border-[#3E7D55] focus:border-[#4CAF50] focus:ring-2 focus:ring-[#4CAF50] outline-none bg-white"
              />
              {errors.Sowing_Date && (
                <p className="text-[#E53935] text-sm mt-1">
                  {errors.Sowing_Date}
                </p>
              )}
            </div>

            <div>
              <label className="font-semibold text-[#3E7D55] text-sm mb-1 block">
                Expected Harvest Date
              </label>
              <input
                type="date"
                name="Expected_Harvest_Date"
                onChange={handleChange}
                value={
                  inputs.Expected_Harvest_Date
                    ? inputs.Expected_Harvest_Date.substring(0, 10)
                    : ""
                }
                className="w-full px-4 py-2 rounded-lg border border-[#3E7D55] focus:border-[#4CAF50] focus:ring-2 focus:ring-[#4CAF50] outline-none bg-white"
              />
              {errors.Expected_Harvest_Date && (
                <p className="text-[#E53935] text-sm mt-1">
                  {errors.Expected_Harvest_Date}
                </p>
              )}
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 mt-4 bg-[#4CAF50] text-white font-semibold rounded-lg hover:bg-[#3E7D55] transition"
          >
            Update Crop
          </button>
        </form>
      </div>
    </div>
  );
}

export default UpdateCrop;
