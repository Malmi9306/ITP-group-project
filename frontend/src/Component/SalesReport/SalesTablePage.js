import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-hot-toast";

export default function SalesTablePage() {
  const { year, month } = useParams();
  const navigate = useNavigate();

  const [sales, setSales] = useState([]);
  const [crops, setCrops] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentId, setCurrentId] = useState(null);

  const [modalData, setModalData] = useState({
    cropName: "",
    quantity: "",
    unitPrice: "",
    stock: 0,
    errors: {},
  });

  useEffect(() => {
    loadSales();
    loadCrops();
  }, [year, month]);

  const loadSales = async () => {
    const res = await axios.get(`http://localhost:5000/sales/${year}/${month}`);
    setSales(res.data);
  };

  const loadCrops = async () => {
    try {
      const res = await axios.get("http://localhost:5000/crops");
      setCrops(res.data);
    } catch (err) {
      console.error("Failed to load crops:", err);
    }
  };

  const handleCropChange = async (e) => {
    const cropName = e.target.value;
    setModalData({ ...modalData, cropName, stock: 0 });

    if (cropName) {
      try {
        const res = await axios.get(
          `http://localhost:5000/sales/${cropName}/stock`
        );
        setModalData((prev) => ({
          ...prev,
          stock: res.data.stock,
          unitPrice: res.data.unitPrice,
        }));
      } catch (err) {
        toast.error(err.response?.data?.error || "Failed to fetch stock");
      }
    }
  };

  const handleSaveSaleWithValidation = async () => {
    const errors = {};

    if (!modalData.cropName) errors.cropName = "Please select a crop.";
    if (!modalData.quantity)
      errors.quantity = "Quantity is required.";
    else if (isNaN(modalData.quantity) || Number(modalData.quantity) <= 0)
      errors.quantity = "Please enter a valid positive number.";
    if (!modalData.unitPrice)
      errors.unitPrice = "Unit price is required.";
    else if (isNaN(modalData.unitPrice) || Number(modalData.unitPrice) <= 0)
      errors.unitPrice = "Please enter a valid positive number.";

    if (Object.keys(errors).length > 0) {
      setModalData((prev) => ({ ...prev, errors }));
      return;
    }

    try {
      const { cropName, quantity, unitPrice, stock } = modalData;
      const qty = Number(quantity);
      const price = Number(unitPrice);

      if (qty > stock && !isEditing) {
        toast.error(`Not enough stock! Available: ${stock}`);
        return;
      }

      if (isEditing && currentId) {
        await axios.put(`http://localhost:5000/sales/${currentId}`, {
          cropName,
          quantity: qty,
          unitPrice: price,
        });
        toast.success("Sale updated successfully");
      } else {
        const res = await axios.post("http://localhost:5000/sales", {
          cropName,
          quantity: qty,
          unitPrice: price,
        });
        setSales([...sales, res.data.sale]);
        toast.success("Sale added successfully");
      }

      setShowModal(false);
      resetModal();
      loadSales();
    } catch (err) {
      toast.error(err.response?.data?.error || "Failed to save sale");
    }
  };

  const resetModal = () => {
    setModalData({
      cropName: "",
      quantity: "",
      unitPrice: "",
      stock: 0,
      errors: {},
    });
    setIsEditing(false);
    setCurrentId(null);
  };

  const handleEdit = (sale) => {
    setIsEditing(true);
    setCurrentId(sale._id);
    setModalData({
      cropName: sale.cropName,
      quantity: sale.quantity,
      unitPrice: sale.unitPrice,
      stock: sale.stock || 0,
      errors: {},
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/sales/${id}`);
    setSales(sales.filter((s) => s._id !== id));
    toast.success("Sale deleted successfully");
  };

  const totalIncome = sales.reduce((sum, s) => sum + s.income, 0);

  return (
    <div className="p-6 max-w-6xl mx-auto" style={{ backgroundColor: "#E6F4EA" }}>
      <div className="flex justify-between mb-6">
        <h1 className="text-2xl font-bold text-[#1F4D3A]">
          🧾 Sales Report — {year}-{month}
        </h1>
        <div className="flex flex-row gap-4">
          <button
            onClick={() => {
              resetModal();
              setShowModal(true);
            }}
            className="bg-[#4CAF50] hover:bg-[#3E7D55] text-white font-semibold px-5 py-2.5 rounded-md shadow-md transition-all duration-200"
          >
            ➕ Add Sale
          </button>

          <button
            onClick={() => navigate(`/invoice/${year}/${month}`)}
            className="bg-[#3E7D55] hover:bg-[#2E6442] text-white font-semibold px-5 py-2.5 rounded-md shadow-md transition-all duration-200"
          >
            📊 Invoice Report
          </button>
        </div>
      </div>

      <div className="bg-white/90 shadow-lg rounded-xl overflow-x-auto border border-[#C8E6C9]">
        <table className="w-full text-sm text-left">
          <thead className="bg-[#E8F5E9] text-[#1F4D3A] uppercase text-xs">
            <tr>
              <th className="px-4 py-3">Crop</th>
              <th className="px-4 py-3">Quantity</th>
              <th className="px-4 py-3">Unit Price</th>
              <th className="px-4 py-3">Income</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {sales.map((s) => (
              <tr
                key={s._id}
                className="border-b hover:bg-[#F1F8F5] transition-colors"
              >
                <td className="px-4 py-3 text-[#3E7D55]">{s.cropName}</td>
                <td className="px-4 py-3 text-[#3E7D55]">{s.quantity}</td>
                <td className="px-4 py-3 text-[#3E7D55]">Rs. {s.unitPrice}</td>
                <td className="px-4 py-3 font-semibold text-[#1F4D3A]">
                  Rs. {s.income}
                </td>
                <td className="px-4 py-3 flex gap-2">
                  <button
                    onClick={() => handleEdit(s)}
                    className="bg-[#FFD54F] hover:bg-[#FFC107] text-[#1F4D3A] px-3 py-1 rounded transition"
                  >
                    ✏️ Edit
                  </button>
                  <button
                    onClick={() => handleDelete(s._id)}
                    className="bg-[#E53935] hover:bg-[#C62828] text-white px-3 py-1 rounded transition"
                  >
                    🗑 Delete
                  </button>
                </td>
              </tr>
            ))}
            <tr className="font-bold bg-[#E8F5E9]">
              <td colSpan="3" className="px-4 py-3 text-right text-[#1F4D3A]">
                Total Income
              </td>
              <td className="px-4 py-3 text-[#4CAF50]">Rs. {totalIncome}</td>
              <td></td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* ✅ Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white rounded-xl shadow-xl p-6 w-96 border border-[#C8E6C9]">
            <h2 className="text-lg font-bold text-[#1F4D3A] mb-4">
              {isEditing ? "Edit Sale" : "Add Sale"}
            </h2>

            {/* Crop */}
            <label className="block mb-2 text-[#3E7D55] font-medium">
              Crop
            </label>
            <select
              value={modalData.cropName}
              onChange={handleCropChange}
              disabled={isEditing}
              className={`w-full border rounded px-3 py-2 mb-1 focus:ring-2 focus:ring-[#4CAF50] focus:outline-none ${
                modalData.errors?.cropName
                  ? "border-[#E53935]"
                  : "border-[#3E7D55]"
              }`}
            >
              <option value="">Select Crop</option>
              {crops.map((c) => (
                <option key={c._id} value={c.crop_Type}>
                  {c.crop_Type}
                </option>
              ))}
            </select>
            {modalData.errors?.cropName && (
              <p className="text-[#E53935] text-xs mb-2">
                {modalData.errors.cropName}
              </p>
            )}

            {modalData.stock > 0 && !isEditing && (
              <p className="text-sm text-[#3E7D55] mb-2">
                Available Stock:{" "}
                <span className="font-semibold text-[#1F4D3A]">
                  {modalData.stock}
                </span>{" "}
                units
              </p>
            )}

            {/* Quantity */}
            <label className="block mb-2 text-[#3E7D55] font-medium">
              Quantity (kg)
            </label>
            <input
              type="number"
              value={modalData.quantity}
              onChange={(e) =>
                setModalData({ ...modalData, quantity: e.target.value })
              }
              className={`w-full border rounded px-3 py-2 mb-1 focus:ring-2 focus:ring-[#4CAF50] focus:outline-none ${
                modalData.errors?.quantity
                  ? "border-[#E53935]"
                  : "border-[#3E7D55]"
              }`}
            />
            {modalData.errors?.quantity && (
              <p className="text-[#E53935] text-xs mb-2">
                {modalData.errors.quantity}
              </p>
            )}

            {/* Unit Price */}
            <label className="block mb-2 text-[#3E7D55] font-medium">
              Unit Price
            </label>
            <input
              type="number"
              value={modalData.unitPrice}
              onChange={(e) =>
                setModalData({ ...modalData, unitPrice: e.target.value })
              }
              className={`w-full border rounded px-3 py-2 mb-1 focus:ring-2 focus:ring-[#4CAF50] focus:outline-none ${
                modalData.errors?.unitPrice
                  ? "border-[#E53935]"
                  : "border-[#3E7D55]"
              }`}
            />
            {modalData.errors?.unitPrice && (
              <p className="text-[#E53935] text-xs mb-2">
                {modalData.errors.unitPrice}
              </p>
            )}

            {/* Buttons */}
            <div className="flex justify-end gap-2 mt-4">
              <button
                onClick={() => {
                  resetModal();
                  setShowModal(false);
                }}
                className="px-4 py-2 bg-[#9E9E9E] hover:bg-[#757575] text-white rounded transition"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveSaleWithValidation}
                className="px-4 py-2 bg-[#4CAF50] hover:bg-[#3E7D55] text-white rounded transition"
              >
                {isEditing ? "Update" : "Save"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
