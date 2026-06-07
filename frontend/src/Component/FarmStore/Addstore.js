import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Addstore() {
  const navigate = useNavigate();

  const [inputs, setInputs] = useState({
    inventoryId: "",
    itemName: "",
    category: "",
    quantity: "",
    unitPrice: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setInputs((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
  };

  const validate = () => {
    let tempErrors = {};

    if (!inputs.inventoryId.trim()) {
      tempErrors.inventoryId = "Inventory ID is required";
    }

    if (!inputs.itemName.trim()) {
      tempErrors.itemName = "Item Name is required";
    }

    if (!inputs.category.trim()) {
      tempErrors.category = "Category is required";
    }

    if (!inputs.quantity) {
      tempErrors.quantity = "Quantity is required";
    } else if (isNaN(inputs.quantity)) {
      tempErrors.quantity = "Quantity must be a number";
    } else if (Number(inputs.quantity) <= 0) {
      tempErrors.quantity = "Quantity must be greater than 0";
    }

    if (!inputs.unitPrice) {
      tempErrors.unitPrice = "Unit Price is required";
    } else if (isNaN(inputs.unitPrice)) {
      tempErrors.unitPrice = "Unit Price must be a number";
    } else if (Number(inputs.unitPrice) <= 0) {
      tempErrors.unitPrice = "Unit Price must be greater than 0";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return; // Stop submission if validation fails

    try {
      await axios.post("http://localhost:5000/farmstore", {
        inventoryId: inputs.inventoryId,
        itemName: inputs.itemName,
        category: inputs.category,
        quantity: inputs.quantity,
        unitPrice: inputs.unitPrice,
      });
      navigate("/storedetails");
    } catch (err) {
      console.error("Failed to submit store:", err);
      alert("Error: Could not save store. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">📦</span>
          </div>
          <h1 className="text-2xl font-semibold text-gray-900 mb-2">Add New Item</h1>
          <p className="text-gray-500 text-sm">Add inventory to your farm store</p>
        </div>

        {/* Form */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Inventory ID */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Inventory ID
              </label>
              <input
                type="text"
                name="inventoryId"
                onChange={handleChange}
                value={inputs.inventoryId}
                placeholder="Enter inventory ID"
                className={`w-full px-3 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                  errors.inventoryId ? 'border-red-300 bg-red-50' : 'border-gray-300 hover:border-gray-400'
                }`}
              />
              {errors.inventoryId && (
                <span className="text-red-500 text-xs mt-1 block">
                  {errors.inventoryId}
                </span>
              )}
            </div>

            {/* Item Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Item Name
              </label>
              <input
                type="text"
                name="itemName"
                onChange={handleChange}
                value={inputs.itemName}
                placeholder="Enter item name"
                className={`w-full px-3 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                  errors.itemName ? 'border-red-300 bg-red-50' : 'border-gray-300 hover:border-gray-400'
                }`}
              />
              {errors.itemName && (
                <span className="text-red-500 text-xs mt-1 block">
                  {errors.itemName}
                </span>
              )}
            </div>

            {/* Category */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Category
              </label>
              <input
                type="text"
                name="category"
                onChange={handleChange}
                value={inputs.category}
                placeholder="e.g., Seeds, Fertilizers"
                className={`w-full px-3 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                  errors.category ? 'border-red-300 bg-red-50' : 'border-gray-300 hover:border-gray-400'
                }`}
              />
              {errors.category && (
                <span className="text-red-500 text-xs mt-1 block">
                  {errors.category}
                </span>
              )}
            </div>

            {/* Quantity and Price Row */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Quantity
                </label>
                <input
                  type="number"
                  name="quantity"
                  onChange={handleChange}
                  value={inputs.quantity}
                  placeholder="0"
                  min="0"
                  className={`w-full px-3 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                    errors.quantity ? 'border-red-300 bg-red-50' : 'border-gray-300 hover:border-gray-400'
                  }`}
                />
                {errors.quantity && (
                  <span className="text-red-500 text-xs mt-1 block">
                    {errors.quantity}
                  </span>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Unit Price
                </label>
                <input
                  type="number"
                  name="unitPrice"
                  onChange={handleChange}
                  value={inputs.unitPrice}
                  placeholder="0.00"
                  min="0"
                  step="0.01"
                  className={`w-full px-3 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                    errors.unitPrice ? 'border-red-300 bg-red-50' : 'border-gray-300 hover:border-gray-400'
                  }`}
                />
                {errors.unitPrice && (
                  <span className="text-red-500 text-xs mt-1 block">
                    {errors.unitPrice}
                  </span>
                )}
              </div>
            </div>

            {/* Submit Button */}
            <button 
              type="submit" 
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 px-4 rounded-lg text-sm transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 mt-6"
            >
              Add Item
            </button>
          </form>
        </div>

        {/* Back Link */}
        <div className="text-center mt-6">
          <a 
            href="/storedetails" 
            className="text-gray-500 hover:text-gray-700 text-sm transition-colors"
          >
            ← Back to Store Details
          </a>
        </div>
      </div>
    </div>
  );
}

export default Addstore;
