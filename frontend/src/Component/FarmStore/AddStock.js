import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import "./AddStock.css";

function AddStock() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = Boolean(id);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [initialLoading, setInitialLoading] = useState(isEditMode);

  const [formData, setFormData] = useState({
    inventoryId: "",
    itemName: "",
    category: "",
    quantity: "",
    unitPrice: "",
    description: "",
    supplier: "",
    expiryDate: "",
  });

  const [errors, setErrors] = useState({});

  // Fetch data for edit mode
  useEffect(() => {
    if (isEditMode) {
      const fetchItemData = async () => {
        try {
          const response = await axios.get(`http://localhost:5000/farmstore/${id}`);
          const itemData = response.data.store;
          
          setFormData({
            inventoryId: itemData.inventoryId || "",
            itemName: itemData.itemName || "",
            category: itemData.category || "",
            quantity: itemData.quantity || "",
            unitPrice: itemData.unitPrice || "",
            description: itemData.description || "",
            supplier: itemData.supplier || "",
            expiryDate: itemData.expiryDate || "",
          });
        } catch (error) {
          console.error("Error fetching item data:", error);
          setErrors({
            fetch: "Failed to load item data. Please try again.",
          });
        } finally {
          setInitialLoading(false);
        }
      };
      
      fetchItemData();
    }
  }, [id, isEditMode]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    // Required field validation
    if (!formData.inventoryId.trim()) {
      newErrors.inventoryId = "Inventory ID is required";
    } else if (formData.inventoryId.length < 3) {
      newErrors.inventoryId = "Inventory ID must be at least 3 characters";
    }

    if (!formData.itemName.trim()) {
      newErrors.itemName = "Item name is required";
    } else if (formData.itemName.length < 2) {
      newErrors.itemName = "Item name must be at least 2 characters";
    }

    if (!formData.category.trim()) {
      newErrors.category = "Category is required";
    }

    if (!formData.quantity) {
      newErrors.quantity = "Quantity is required";
    } else if (isNaN(formData.quantity) || Number(formData.quantity) <= 0) {
      newErrors.quantity = "Quantity must be a positive number";
    }

    if (!formData.unitPrice) {
      newErrors.unitPrice = "Unit price is required";
    } else if (isNaN(formData.unitPrice) || Number(formData.unitPrice) <= 0) {
      newErrors.unitPrice = "Unit price must be a positive number";
    }

    if (!formData.supplier.trim()) {
      newErrors.supplier = "Supplier is required";
    }

    // Optional field validation
    if (formData.description && formData.description.length > 200) {
      newErrors.description = "Description must be less than 200 characters";
    }

    if (formData.expiryDate) {
      const today = new Date();
      const expiry = new Date(formData.expiryDate);
      if (expiry <= today) {
        newErrors.expiryDate = "Expiry date must be in the future";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);
    setSuccess(false);

    try {
      const payload = {
        inventoryId: formData.inventoryId,
        itemName: formData.itemName,
        category: formData.category,
        quantity: formData.quantity,
        unitPrice: formData.unitPrice,
        description: formData.description,
        supplier: formData.supplier,
        expiryDate: formData.expiryDate,
      };

      let response;
      if (isEditMode) {
        response = await axios.put(`http://localhost:5000/farmstore/${id}`, payload);
      } else {
        response = await axios.post("http://localhost:5000/farmstore", payload);
      }

      if (response.status === 200 || response.status === 201) {
        setSuccess(true);
        setTimeout(() => {
          navigate("/storedetails");
        }, 2000);
      }
    } catch (error) {
      console.error(`Error ${isEditMode ? 'updating' : 'adding'} stock:`, error);
      setErrors({
        submit: error.response?.data?.message || `Failed to ${isEditMode ? 'update' : 'add'} stock item. Please try again.`,
      });
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      inventoryId: "",
      itemName: "",
      category: "",
      quantity: "",
      unitPrice: "",
      description: "",
      supplier: "",
      expiryDate: "",
    });
    setErrors({});
    setSuccess(false);
  };

  const categories = [
    "Seeds",
    "Fertilizers",
    "Pesticides",
    "Tools",
    "Equipment",
    "Feed",
    "Medicine",
    "Other"
  ];

  if (initialLoading) {
    return (
      <div className="loading-state">
        <div className="loading-card">
          <div className="loading-spinner" style={{width: '48px', height: '48px', margin: '0 auto 1rem'}}></div>
          <p style={{color: '#666'}}>Loading item data...</p>
        </div>
      </div>
    );
  }

  if (success) {
    return (
      <div className="success-state">
        <div className="success-card">
          <div className="success-icon">
            <span>✅</span>
          </div>
          <h2 style={{fontSize: '1.5rem', fontWeight: '600', color: '#2E7D32', marginBottom: '0.5rem'}}>Success!</h2>
          <p style={{color: '#666', marginBottom: '1.5rem'}}>Stock item {isEditMode ? 'updated' : 'added'} successfully</p>
          <div className="loading-spinner" style={{width: '24px', height: '24px', margin: '0 auto'}}></div>
          <p style={{fontSize: '0.9rem', color: '#999', marginTop: '0.5rem'}}>Redirecting to store details...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="addstock-page">
      <div className="addstock-container">
        {/* Header */}
        <div className="addstock-header">
          <div className="addstock-icon">
            <span>📦</span>
          </div>
          <h1 className="addstock-title">
            {isEditMode ? 'Edit Stock Item' : 'Add Stock Item'}
          </h1>
          <p className="addstock-subtitle">
            {isEditMode ? 'Update inventory item details' : 'Add new inventory items to your farm store'}
          </p>
        </div>

        {/* Form */}
        <div className="addstock-form-card">
          <form onSubmit={handleSubmit}>
            {/* Basic Information */}
            <div className="form-section">
              <h3 className="section-title">Basic Information</h3>
              
              <div className="form-grid">
                {/* Inventory ID */}
                <div className="form-group">
                  <label>
                    Inventory ID <span className="required-asterisk">*</span>
                  </label>
                  <input
                    type="text"
                    name="inventoryId"
                    value={formData.inventoryId}
                    onChange={handleChange}
                    placeholder="e.g., INV-001"
                    className={`form-input ${errors.inventoryId ? 'error' : ''}`}
                  />
                  {errors.inventoryId && (
                    <span className="error-message">
                      {errors.inventoryId}
                    </span>
                  )}
                </div>

                {/* Item Name */}
                <div className="form-group">
                  <label>
                    Item Name <span className="required-asterisk">*</span>
                  </label>
                  <input
                    type="text"
                    name="itemName"
                    value={formData.itemName}
                    onChange={handleChange}
                    placeholder="Enter item name"
                    className={`form-input ${errors.itemName ? 'error' : ''}`}
                  />
                  {errors.itemName && (
                    <span className="error-message">
                      {errors.itemName}
                    </span>
                  )}
                </div>

                {/* Category */}
                <div className="form-group">
                  <label>
                    Category <span className="required-asterisk">*</span>
                  </label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className={`form-select ${errors.category ? 'error' : ''}`}
                  >
                    <option value="">Select category</option>
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                  {errors.category && (
                    <span className="error-message">
                      {errors.category}
                    </span>
                  )}
                </div>

                {/* Supplier */}
                <div className="form-group">
                  <label>
                    Supplier <span className="required-asterisk">*</span>
                  </label>
                  <input
                    type="text"
                    name="supplier"
                    value={formData.supplier}
                    onChange={handleChange}
                    placeholder="Enter supplier name"
                    className={`form-input ${errors.supplier ? 'error' : ''}`}
                  />
                  {errors.supplier && (
                    <span className="error-message">
                      {errors.supplier}
                    </span>
                  )}
                </div>
              </div>

              {/* Description */}
              <div className="form-group form-grid-full">
                <label>
                  Description
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Enter item description (optional)"
                  rows={3}
                  className={`form-textarea ${errors.description ? 'error' : ''}`}
                />
                {errors.description && (
                  <span className="error-message">
                    {errors.description}
                  </span>
                )}
                <p className="char-counter">
                  {formData.description.length}/200 characters
                </p>
              </div>
            </div>

            {/* Quantity and Pricing */}
            <div className="form-section">
              <h3 className="section-title">Quantity & Pricing</h3>
              
              <div className="form-grid">
                {/* Quantity */}
                <div className="form-group">
                  <label>
                    Quantity <span className="required-asterisk">*</span>
                  </label>
                  <input
                    type="number"
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleChange}
                    placeholder="0"
                    min="0"
                    step="1"
                    className={`form-input ${errors.quantity ? 'error' : ''}`}
                  />
                  {errors.quantity && (
                    <span className="error-message">
                      {errors.quantity}
                    </span>
                  )}
                </div>

                {/* Unit Price */}
                <div className="form-group">
                  <label>
                    Unit Price (Rs.) <span className="required-asterisk">*</span>
                  </label>
                  <input
                    type="number"
                    name="unitPrice"
                    value={formData.unitPrice}
                    onChange={handleChange}
                    placeholder="0.00"
                    min="0"
                    step="0.01"
                    className={`form-input ${errors.unitPrice ? 'error' : ''}`}
                  />
                  {errors.unitPrice && (
                    <span className="error-message">
                      {errors.unitPrice}
                    </span>
                  )}
                </div>
              </div>

              {/* Total Value Display */}
              {formData.quantity && formData.unitPrice && (
                <div className="total-value-display">
                  <p>
                    <span style={{fontWeight: '600'}}>Total Value:</span> Rs. {(formData.quantity * formData.unitPrice).toLocaleString()}
                  </p>
                </div>
              )}
            </div>

            {/* Additional Information */}
            <div className="form-section">
              <h3 className="section-title">Additional Information</h3>
              
              <div className="form-group">
                <label>
                  Expiry Date
                </label>
                <input
                  type="date"
                  name="expiryDate"
                  value={formData.expiryDate}
                  onChange={handleChange}
                  className={`form-input ${errors.expiryDate ? 'error' : ''}`}
                />
                {errors.expiryDate && (
                  <span className="error-message">
                    {errors.expiryDate}
                  </span>
                )}
              </div>
            </div>

            {/* Error Messages */}
            {(errors.submit || errors.fetch) && (
              <div className="success-message" style={{background: 'rgba(231, 76, 60, 0.1)', borderColor: '#e74c3c', color: '#e74c3c'}}>
                <p>{errors.submit || errors.fetch}</p>
              </div>
            )}

            {/* Action Buttons */}
            <div className="action-buttons">
              <button
                type="submit"
                disabled={loading}
                className="btn-primary"
              >
                {loading ? (
                  <>
                    <div className="loading-spinner"></div>
                    {isEditMode ? 'Updating...' : 'Adding...'}
                  </>
                ) : (
                  isEditMode ? 'Update Stock Item' : 'Add Stock Item'
                )}
              </button>
              
              <button
                type="button"
                onClick={resetForm}
                className="btn-secondary"
              >
                Reset Form
              </button>
            </div>
          </form>
        </div>

        {/* Back Link */}
        <div className="back-link">
          <button
            onClick={() => navigate("/storedetails")}
          >
            ← Back to Store Details
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddStock;
