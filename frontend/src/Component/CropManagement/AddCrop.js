import { useState } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const AddCrop = () => {
  const [formData, setFormData] = useState({
    crop_Type: "",
    crop_Variety: "",
    Area_of_Cultivation: "",
    Sowing_Date: "",
    Expected_Harvest_Date: "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const validate = () => {
    const newErrors = {};
    const stringRegex = /^[A-Za-z\s]+$/;

    if (!formData.crop_Type?.trim()) {
      newErrors.crop_Type = "Crop type is required";
    } else if (!stringRegex.test(formData.crop_Type)) {
      newErrors.crop_Type = "Crop type must contain only letters";
    }

    if (!formData.crop_Variety?.trim()) {
      newErrors.crop_Variety = "Crop variety is required";
    } else if (!stringRegex.test(formData.crop_Variety)) {
      newErrors.crop_Variety = "Crop variety must contain only letters";
    }

    if (!formData.Area_of_Cultivation?.trim()) {
      newErrors.Area_of_Cultivation = "Area of cultivation is required";
    } else if (isNaN(formData.Area_of_Cultivation)) {
      newErrors.Area_of_Cultivation = "Area must be a number";
    } else if (Number(formData.Area_of_Cultivation) <= 0) {
      newErrors.Area_of_Cultivation = "Area must be a positive number";
    }

    if (!formData.Sowing_Date)
      newErrors.Sowing_Date = "Sowing date is required";
    if (!formData.Expected_Harvest_Date)
      newErrors.Expected_Harvest_Date = "Harvest date is required";

    if (formData.Sowing_Date && formData.Expected_Harvest_Date) {
      if (
        new Date(formData.Expected_Harvest_Date) <=
        new Date(formData.Sowing_Date)
      ) {
        newErrors.Expected_Harvest_Date =
          "Harvest date must be after sowing date";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const change = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      await axios.post("http://localhost:5000/crops", formData);
      setFormData({
        crop_Type: "",
        crop_Variety: "",
        Area_of_Cultivation: "",
        Sowing_Date: "",
        Expected_Harvest_Date: "",
      });
      setErrors({});
      toast.success("Crop added successfully");
      navigate("/cropdetails");
    } catch (err) {
      toast.error("Failed to add crop");
    }
    setLoading(false);
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-6"
      style={{ backgroundColor: "#E6F4EA" }}
    >
      <div className="bg-white/80 backdrop-blur-md p-8 rounded-xl shadow-lg w-full max-w-2xl border border-white/30">
        <h2 className="text-2xl font-bold text-[#1F4D3A] mb-6 text-center">
          🌾 Add New Crop
        </h2>

        <form className="space-y-6" onSubmit={submit}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Crop Type */}
            <div>
              <label
                htmlFor="crop_Type"
                className="block text-sm font-medium text-[#3E7D55] mb-1"
              >
                Crop Type
              </label>
              <input
                id="crop_Type"
                className="w-full px-4 py-2 border border-[#3E7D55] rounded-lg focus:ring-2 focus:ring-[#4CAF50] focus:outline-none"
                name="crop_Type"
                placeholder="e.g. Paddy"
                value={formData.crop_Type}
                onChange={change}
              />
              {errors.crop_Type && (
                <p className="text-[#E53935] text-sm mt-1">
                  {errors.crop_Type}
                </p>
              )}
            </div>

            {/* Crop Variety */}
            <div>
              <label
                htmlFor="crop_Variety"
                className="block text-sm font-medium text-[#3E7D55] mb-1"
              >
                Crop Variety
              </label>
              <input
                id="crop_Variety"
                className="w-full px-4 py-2 border border-[#3E7D55] rounded-lg focus:ring-2 focus:ring-[#4CAF50] focus:outline-none"
                name="crop_Variety"
                placeholder="e.g. BG-300"
                value={formData.crop_Variety}
                onChange={change}
              />
              {errors.crop_Variety && (
                <p className="text-[#E53935] text-sm mt-1">
                  {errors.crop_Variety}
                </p>
              )}
            </div>
          </div>

          {/* Area of Cultivation */}
          <div>
            <label
              htmlFor="Area_of_Cultivation"
              className="block text-sm font-medium text-[#3E7D55] mb-1"
            >
              Area of Cultivation (in acres)
            </label>
            <input
              id="Area_of_Cultivation"
              className="w-full px-4 py-2 border border-[#3E7D55] rounded-lg focus:ring-2 focus:ring-[#4CAF50] focus:outline-none"
              name="Area_of_Cultivation"
              placeholder="e.g. 5"
              value={formData.Area_of_Cultivation}
              onChange={change}
            />
            {errors.Area_of_Cultivation && (
              <p className="text-[#E53935] text-sm mt-1">
                {errors.Area_of_Cultivation}
              </p>
            )}
          </div>

          {/* Sowing & Harvest Dates */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="Sowing_Date"
                className="block text-sm font-medium text-[#3E7D55] mb-1"
              >
                Sowing Date
              </label>
              <input
                type="date"
                id="Sowing_Date"
                className="w-full px-4 py-2 border border-[#3E7D55] rounded-lg focus:ring-2 focus:ring-[#4CAF50] focus:outline-none"
                name="Sowing_Date"
                value={formData.Sowing_Date}
                onChange={change}
              />
              {errors.Sowing_Date && (
                <p className="text-[#E53935] text-sm mt-1">
                  {errors.Sowing_Date}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="Expected_Harvest_Date"
                className="block text-sm font-medium text-[#3E7D55] mb-1"
              >
                Expected Harvest Date
              </label>
              <input
                type="date"
                id="Expected_Harvest_Date"
                className="w-full px-4 py-2 border border-[#3E7D55] rounded-lg focus:ring-2 focus:ring-[#4CAF50] focus:outline-none"
                name="Expected_Harvest_Date"
                value={formData.Expected_Harvest_Date}
                onChange={change}
              />
              {errors.Expected_Harvest_Date && (
                <p className="text-[#E53935] text-sm mt-1">
                  {errors.Expected_Harvest_Date}
                </p>
              )}
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 px-4 bg-[#4CAF50] hover:bg-[#3E7D55] text-white font-semibold rounded-lg shadow-md transition disabled:opacity-70"
          >
            {loading ? "Loading..." : "Add Crop"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddCrop;
