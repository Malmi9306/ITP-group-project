import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "./StoreDetails.css";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import * as XLSX from "xlsx";

// Report Generation Modal Component
const ReportModal = ({ isOpen, onClose, onGenerate, loading, reportType, setReportType, dateRange, setDateRange }) => {
  if (!isOpen) return null;

  // Get today's date in YYYY-MM-DD format
  const today = new Date().toISOString().split('T')[0];

  // Validate date range
  const validateDateRange = () => {
    if (dateRange.from && dateRange.to) {
      const fromDate = new Date(dateRange.from);
      const toDate = new Date(dateRange.to);
      const todayDate = new Date();
      
      // Check if dates are in the future
      if (fromDate > todayDate || toDate > todayDate) {
        alert("Please select dates from today or earlier. Future dates are not allowed.");
        return false;
      }
      
      // Check if from date is after to date
      if (fromDate > toDate) {
        alert("Start date cannot be after end date. Please select a valid date range.");
        return false;
      }
    }
    return true;
  };

  const handleGenerate = () => {
    if (validateDateRange()) {
      onGenerate();
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black bg-opacity-50 transition-opacity" onClick={onClose}></div>
      
      {/* Modal */}
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative transform overflow-hidden rounded-xl bg-white shadow-2xl transition-all w-full max-w-md">
          {/* Header */}
          <div className="bg-blue-50 px-6 py-4 border-b border-blue-200">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-blue-600 text-xl">📊</span>
                </div>
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-semibold text-blue-900">Generate Report</h3>
                <p className="text-sm text-blue-700">Choose report type and options</p>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="px-6 py-6">
            <div className="space-y-4">
              {/* Report Type Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Report Type
                </label>
                <select
                  value={reportType}
                  onChange={(e) => setReportType(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="inventory">Complete Inventory Report</option>
                  <option value="lowStock">Low Stock Alert Report</option>
                  <option value="category">Category-wise Summary</option>
                  <option value="value">High Value Items Report</option>
                </select>
              </div>

              {/* Date Range Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date Range (Optional)
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="date"
                    value={dateRange.from}
                    max={today}
                    onChange={(e) => setDateRange(prev => ({ ...prev, from: e.target.value }))}
                    className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    title="Select a date from today or earlier"
                  />
                  <input
                    type="date"
                    value={dateRange.to}
                    max={today}
                    onChange={(e) => setDateRange(prev => ({ ...prev, to: e.target.value }))}
                    className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    title="Select a date from today or earlier"
                  />
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  Future dates are not allowed. Select dates from today or earlier.
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 mt-6">
              <button
                onClick={onClose}
                disabled={loading}
                className="flex-1 bg-gray-200 hover:bg-gray-300 disabled:bg-gray-100 text-gray-800 font-semibold py-3 px-4 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
              >
                Cancel
              </button>
              <button
                onClick={handleGenerate}
                disabled={loading}
                className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 flex items-center justify-center"
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Generating...
                  </>
                ) : (
                  "Generate Report"
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Delete Confirmation Modal Component
const DeleteModal = ({ isOpen, onClose, onConfirm, itemName, loading }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black bg-opacity-50 transition-opacity" onClick={onClose}></div>
      
      {/* Modal */}
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative transform overflow-hidden rounded-xl bg-white shadow-2xl transition-all w-full max-w-md">
          {/* Header */}
          <div className="bg-red-50 px-6 py-4 border-b border-red-200">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                  <span className="text-red-600 text-xl">⚠️</span>
                </div>
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-semibold text-red-900">Delete Item</h3>
                <p className="text-sm text-red-700">This action cannot be undone</p>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="px-6 py-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🗑️</span>
              </div>
              <h4 className="text-lg font-medium text-gray-900 mb-2">
                Are you sure you want to delete?
              </h4>
              <p className="text-gray-600 mb-6">
                <span className="font-medium text-gray-900">"{itemName}"</span> will be permanently removed from your inventory.
              </p>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={onClose}
                disabled={loading}
                className="flex-1 bg-gray-200 hover:bg-gray-300 disabled:bg-gray-100 text-gray-800 font-semibold py-3 px-4 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
              >
                Cancel
              </button>
              <button
                onClick={onConfirm}
                disabled={loading}
                className="flex-1 bg-red-600 hover:bg-red-700 disabled:bg-red-400 text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 flex items-center justify-center"
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Deleting...
                  </>
                ) : (
                  "Delete Item"
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const URL = "http://localhost:5000/farmstore";

const fetchHandler = async () => {
  return await axios.get(URL).then((res) => res.data);
};

function StoreDetails() {
  const [store, setStore] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteModal, setDeleteModal] = useState({
    isOpen: false,
    itemId: null,
    itemName: "",
    loading: false
  });
  const [reportModal, setReportModal] = useState({
    isOpen: false,
    loading: false
  });
  const [reportType, setReportType] = useState("inventory");
  const [dateRange, setDateRange] = useState({
    from: "",
    to: ""
  });

  useEffect(() => {
    fetchHandler()
      .then((data) => {
        setStore(data.store || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching store data:", err);
        setStore([]);
        setLoading(false);
      });
  }, []);

  const openDeleteModal = (id, itemName) => {
    setDeleteModal({
      isOpen: true,
      itemId: id,
      itemName: itemName,
      loading: false
    });
  };

  const closeDeleteModal = () => {
    setDeleteModal({
      isOpen: false,
      itemId: null,
      itemName: "",
      loading: false
    });
  };

  const confirmDelete = async () => {
    setDeleteModal(prev => ({ ...prev, loading: true }));
    
    try {
      await axios.delete(`http://localhost:5000/farmstore/${deleteModal.itemId}`);
      setStore(store.filter(item => item._id !== deleteModal.itemId));
      closeDeleteModal();
    } catch (error) {
      console.error("Error deleting store:", error);
      alert("Error deleting item. Please try again.");
      setDeleteModal(prev => ({ ...prev, loading: false }));
    }
  };

  // Report Generation Functions
  const openReportModal = () => {
    setReportModal({ isOpen: true, loading: false });
  };

  const closeReportModal = () => {
    setReportModal({ isOpen: false, loading: false });
  };

  const generatePDFReport = async (data, title) => {
    try {
      const doc = new jsPDF();
      
      // Main header with green background
      doc.setFillColor(34, 197, 94); // Green-500
      doc.rect(0, 0, doc.internal.pageSize.width, 30, 'F');
      
      // System title in white
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(16);
      doc.setFont(undefined, 'bold');
      doc.text('Farm Management System', doc.internal.pageSize.width / 2, 12, { align: 'center' });
      
      // Subtitle
      doc.setFontSize(10);
      doc.setFont(undefined, 'normal');
      doc.text('Efficient Agricultural Inventory Management', doc.internal.pageSize.width / 2, 20, { align: 'center' });
      
      // Report title
      doc.setTextColor(0, 0, 0);
      doc.setFontSize(14);
      doc.setFont(undefined, 'bold');
      doc.text(title, doc.internal.pageSize.width / 2, 40, { align: 'center' });
      
      // Summary box with light green background
      const summaryY = 50;
      const summaryHeight = 25;
      doc.setFillColor(240, 253, 244); // Green-50
      doc.rect(14, summaryY, doc.internal.pageSize.width - 28, summaryHeight, 'F');
      
      // Summary content
      doc.setFontSize(9);
      doc.setFont(undefined, 'normal');
      doc.setTextColor(0, 0, 0);
      
      // Left column
      doc.text(`Report Period: ${dateRange.from || 'All Time'} - ${dateRange.to || 'Present'}`, 20, summaryY + 8);
      doc.text(`Generated On: ${new Date().toLocaleDateString()}`, 20, summaryY + 14);
      doc.text(`Total Items: ${data.length}`, 20, summaryY + 20);
      
      // Right column
      const rightColumnX = doc.internal.pageSize.width / 2 + 20;
      const categories = [...new Set(data.map(item => item.category))];
      const lowStockCount = data.filter(item => item.quantity < 10).length;
      const totalValue = data.reduce((sum, item) => sum + (item.totalValue || 0), 0);
      
      doc.text(`Categories: ${categories.length}`, rightColumnX, summaryY + 8);
      doc.text(`Low Stock: ${lowStockCount}`, rightColumnX, summaryY + 14);
      doc.text(`Total Value: Rs. ${totalValue.toLocaleString()}`, rightColumnX, summaryY + 20);
      
      // Table starts after summary box
      const tableStartY = summaryY + summaryHeight + 10;
      
      // Check if autoTable is available, otherwise use manual table
      if (typeof doc.autoTable === 'function') {
        // Use autoTable with comprehensive styling
        const tableData = data.map((item, index) => [
          (index + 1).toString(),
          item.itemName || item.name || 'N/A',
          item.category || 'N/A',
          item.quantity || 'N/A',
          item.unitPrice ? `Rs. ${item.unitPrice}` : 'N/A',
          item.totalValue ? `Rs. ${item.totalValue.toLocaleString()}` : 'N/A'
        ]);

        doc.autoTable({
          head: [['No.', 'Item Name', 'Category', 'Quantity', 'Unit Price', 'Total Value']],
          body: tableData,
          startY: tableStartY,
          styles: { 
            fontSize: 9,
            cellPadding: 6,
            lineColor: [229, 231, 235], // Gray-200
            lineWidth: 0.5,
            textColor: [0, 0, 0],
            halign: 'left' // Default alignment
          },
          headStyles: { 
            fillColor: [34, 197, 94], // Green-500
            textColor: [255, 255, 255], // White
            fontStyle: 'bold',
            fontSize: 9,
            cellPadding: 6,
            halign: 'left' // Header alignment
          },
          alternateRowStyles: { 
            fillColor: [240, 253, 244] // Green-50
          },
          columnStyles: {
            0: { cellWidth: 15, halign: 'left' }, // No. - left aligned
            1: { cellWidth: 35, halign: 'left' }, // Item Name - left aligned
            2: { cellWidth: 25, halign: 'left' }, // Category - left aligned
            3: { cellWidth: 20, halign: 'right' }, // Quantity - right aligned
            4: { cellWidth: 25, halign: 'right' }, // Unit Price - right aligned
            5: { cellWidth: 30, halign: 'right' }  // Total Value - right aligned
          }
        });
      } else {
        // Manual table generation with comprehensive styling
        const colWidths = [15, 35, 25, 20, 25, 30];
        const startX = 14;
        let yPosition = tableStartY;
        
        // Table header with green background
        doc.setFillColor(34, 197, 94); // Green-500
        doc.rect(startX, yPosition - 6, colWidths.reduce((a, b) => a + b, 0), 12, 'F');
        
        // White header text - all left aligned
        doc.setTextColor(255, 255, 255);
        doc.setFontSize(9);
        doc.setFont(undefined, 'bold');
        const headers = ['No.', 'Item Name', 'Category', 'Quantity', 'Unit Price', 'Total Value'];
        let currentX = startX;
        
        headers.forEach((header, index) => {
          doc.text(header, currentX + 3, yPosition);
          currentX += colWidths[index];
        });
        
        yPosition += 12;
        
        // Data rows with proper alignment
        doc.setTextColor(0, 0, 0);
        doc.setFont(undefined, 'normal');
        doc.setFontSize(8);
        
        data.forEach((item, index) => {
          if (yPosition > 280) { // Check if we need a new page
            doc.addPage();
            yPosition = 20;
          }
          
          // Alternate row background
          if (index % 2 === 1) {
            doc.setFillColor(240, 253, 244); // Green-50
            doc.rect(startX, yPosition - 4, colWidths.reduce((a, b) => a + b, 0), 8, 'F');
          }
          
          const rowData = [
            (index + 1).toString(),
            item.itemName || item.name || 'N/A',
            item.category || 'N/A',
            item.quantity || 'N/A',
            item.unitPrice ? `Rs. ${item.unitPrice}` : 'N/A',
            item.totalValue ? `Rs. ${item.totalValue.toLocaleString()}` : 'N/A'
          ];
          
          currentX = startX;
          rowData.forEach((cell, cellIndex) => {
            let xOffset = 3; // Default left alignment
            
            // Right align for numerical columns (Quantity, Unit Price, Total Value)
            if (cellIndex >= 3) {
              // Calculate text width and position for right alignment
              const textWidth = doc.getTextWidth(cell.toString());
              xOffset = colWidths[cellIndex] - textWidth - 3;
            }
            
            doc.text(cell.toString(), currentX + xOffset, yPosition);
            currentX += colWidths[cellIndex];
          });
          
          yPosition += 8;
        });
      }

      // Save the PDF
      doc.save(`${title.replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.pdf`);
    } catch (error) {
      console.error("Error generating PDF report:", error);
      throw new Error("Failed to generate PDF report");
    }
  };

  const generateExcelReport = async (data, title) => {
    try {
      const worksheet = XLSX.utils.json_to_sheet(data);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "Report");
      
      // Add summary row
      const summaryData = [
        { '': 'SUMMARY' },
        { '': 'Total Items', 'Value': data.length },
        { '': 'Generated Date', 'Value': new Date().toLocaleDateString() }
      ];
      
      if (data[0] && data[0].totalValue) {
        const totalValue = data.reduce((sum, item) => sum + (item.totalValue || 0), 0);
        summaryData.push({ '': 'Total Value', 'Value': `Rs. ${totalValue.toLocaleString()}` });
      }
      
      const summarySheet = XLSX.utils.json_to_sheet(summaryData);
      XLSX.utils.book_append_sheet(workbook, summarySheet, "Summary");
      
      XLSX.writeFile(workbook, `${title.replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.xlsx`);
    } catch (error) {
      console.error("Error generating Excel report:", error);
      throw new Error("Failed to generate Excel report");
    }
  };

  const getFilteredData = () => {
    let filteredData = [...store];
    
    // Apply date range filter if provided
    if (dateRange.from && dateRange.to) {
      const fromDate = new Date(dateRange.from);
      const toDate = new Date(dateRange.to);
      // Note: Since we don't have date fields in the current data structure,
      // this is a placeholder for future enhancement
    }
    
    return filteredData;
  };

  const getReportData = () => {
    const data = getFilteredData();
    
    switch (reportType) {
      case 'inventory':
        return data.map(item => ({
          inventoryId: item.inventoryId,
          itemName: item.itemName,
          category: item.category,
          quantity: item.quantity,
          unitPrice: item.unitPrice,
          totalValue: item.quantity * item.unitPrice
        }));
      
      case 'lowStock':
        return data
          .filter(item => item.quantity < 10)
          .map(item => ({
            inventoryId: item.inventoryId,
            itemName: item.itemName,
            category: item.category,
            quantity: item.quantity,
            unitPrice: item.unitPrice,
            totalValue: item.quantity * item.unitPrice,
            status: 'Low Stock'
          }));
      
      case 'category':
        const categories = [...new Set(data.map(item => item.category))];
        return categories.map(category => {
          const categoryItems = data.filter(item => item.category === category);
          const totalValue = categoryItems.reduce((sum, item) => sum + (item.quantity * item.unitPrice), 0);
          return {
            category: category,
            count: categoryItems.length,
            totalValue: totalValue,
            avgValue: totalValue / categoryItems.length
          };
        });
      
      case 'value':
        return data
          .filter(item => (item.quantity * item.unitPrice) > 10000)
          .sort((a, b) => (b.quantity * b.unitPrice) - (a.quantity * a.unitPrice))
          .map(item => ({
            inventoryId: item.inventoryId,
            itemName: item.itemName,
            category: item.category,
            quantity: item.quantity,
            unitPrice: item.unitPrice,
            totalValue: item.quantity * item.unitPrice
          }));
      
      default:
        return data;
    }
  };

  const handleGenerateReport = async (format) => {
    setReportModal(prev => ({ ...prev, loading: true }));
    
    try {
      const reportData = getReportData();
      
      if (!reportData || reportData.length === 0) {
        throw new Error("No data available for the selected report type");
      }
      
      const reportTitle = `Farm Store ${reportType.charAt(0).toUpperCase() + reportType.slice(1)} Report`;
      
      if (format === 'pdf') {
        await generatePDFReport(reportData, reportTitle);
      } else if (format === 'excel') {
        await generateExcelReport(reportData, reportTitle);
      } else {
        throw new Error("Invalid report format selected");
      }
      
      closeReportModal();
    } catch (error) {
      console.error("Error generating report:", error);
      const errorMessage = error.message || "Error generating report. Please try again.";
      alert(errorMessage);
      setReportModal(prev => ({ ...prev, loading: false }));
    }
  };

  // Calculate statistics
  const totalItems = store.length;
  const totalValue = store.reduce((sum, item) => sum + (item.quantity * item.unitPrice), 0);
  const categories = [...new Set(store.map(item => item.category))];
  const lowStockItems = store.filter(item => item.quantity < 10);

  if (loading) {
    return (
      <div className="loading-state">
        <div className="loading-content">
          <div className="loading-spinner"></div>
          <p className="loading-text">Loading store details...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="storedetails-page">
      <div className="storedetails-container">
        {/* Header Section */}
        <div className="storedetails-header">
          <div className="storedetails-header-content">
            <div>
              <h1 className="storedetails-title">
                📦 Stock Management
              </h1>
              <p className="storedetails-subtitle">Manage your farm store inventory</p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={openReportModal}
                className="storedetails-report-button"
              >
                <span>📊</span>
                Generate Report
              </button>
              <Link
                to="/addstock"
                className="storedetails-add-button"
              >
                <span>+</span>
                Add New Item
              </Link>
            </div>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="stats-grid">
          <div className="stat-card stat-card--total-items">
            <div className="stat-card-content">
              <div className="stat-icon">
                <span>📦</span>
              </div>
              <div className="stat-info">
                <p className="stat-label">Total Items</p>
                <p className="stat-value">{totalItems}</p>
              </div>
            </div>
          </div>

          <div className="stat-card stat-card--total-value">
            <div className="stat-card-content">
              <div className="stat-icon">
                <span>💰</span>
              </div>
              <div className="stat-info">
                <p className="stat-label">Total Value</p>
                <p className="stat-value">Rs. {totalValue.toLocaleString()}</p>
              </div>
            </div>
          </div>

          <div className="stat-card stat-card--categories">
            <div className="stat-card-content">
              <div className="stat-icon">
                <span>🏷️</span>
              </div>
              <div className="stat-info">
                <p className="stat-label">Categories</p>
                <p className="stat-value">{categories.length}</p>
              </div>
            </div>
          </div>

          <div className="stat-card stat-card--low-stock">
            <div className="stat-card-content">
              <div className="stat-icon">
                <span>⚠️</span>
              </div>
              <div className="stat-info">
                <p className="stat-label">Low Stock</p>
                <p className="stat-value">{lowStockItems.length}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Store Items Table */}
        <div className="main-content-card">
          <div className="main-content-header">
            <h2 className="main-content-title">Inventory Items</h2>
          </div>

          {store.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="inventory-table">
                <thead>
                  <tr>
                    <th>Inventory ID</th>
                    <th>Item Name</th>
                    <th>Category</th>
                    <th>Quantity</th>
                    <th>Unit Price</th>
                    <th>Total Value</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {store.map((item) => (
                    <tr key={item._id}>
                      <td>
                        {item.inventoryId}
                      </td>
                      <td>
                        {item.itemName}
                      </td>
                      <td>
                        <span className="category-badge">
                          {item.category}
                        </span>
                      </td>
                      <td>
                        <span className={`quantity-badge ${
                          item.quantity < 10 
                            ? 'quantity-badge--low' 
                            : item.quantity < 50 
                            ? 'quantity-badge--medium' 
                            : 'quantity-badge--high'
                        }`}>
                          {item.quantity}
                        </span>
                      </td>
                      <td>
                        Rs. {item.unitPrice}
                      </td>
                      <td>
                        Rs. {(item.quantity * item.unitPrice).toLocaleString()}
                      </td>
                      <td>
                        <div style={{display: 'flex', gap: '0.5rem'}}>
                          <Link
                            to={`/storedetails/${item._id}`}
                            className="action-link action-link--edit"
                          >
                            Edit
                          </Link>
                          <button
                            onClick={() => openDeleteModal(item._id, item.itemName)}
                            className="action-link action-link--delete"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-state-icon">📦</div>
              <h3 className="empty-state-title">No items found</h3>
              <p className="empty-state-description">Get started by adding your first inventory item.</p>
              <Link
                to="/addstock"
                className="empty-state-button"
              >
                Add First Item
              </Link>
            </div>
          )}
        </div>

        {/* Category Summary */}
        {categories.length > 0 && (
          <div className="category-overview">
            <h3 className="category-overview-title">Category Overview</h3>
            <div className="category-grid">
              {categories.map((category) => {
                const categoryItems = store.filter(item => item.category === category);
                const categoryValue = categoryItems.reduce((sum, item) => sum + (item.quantity * item.unitPrice), 0);
                return (
                  <div key={category} className="category-card">
                    <h4 className="category-card-title">{category}</h4>
                    <p className="category-card-info">{categoryItems.length} items</p>
                    <p className="category-card-value">Rs. {categoryValue.toLocaleString()}</p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Report Generation Modal */}
        <ReportModal
          isOpen={reportModal.isOpen}
          onClose={closeReportModal}
          onGenerate={() => {
            // Show format selection
            const format = window.confirm("Choose format:\nOK for PDF\nCancel for Excel");
            handleGenerateReport(format ? 'pdf' : 'excel');
          }}
          loading={reportModal.loading}
          reportType={reportType}
          setReportType={setReportType}
          dateRange={dateRange}
          setDateRange={setDateRange}
        />

        {/* Delete Confirmation Modal */}
        <DeleteModal
          isOpen={deleteModal.isOpen}
          onClose={closeDeleteModal}
          onConfirm={confirmDelete}
          itemName={deleteModal.itemName}
          loading={deleteModal.loading}
        />
      </div>
    </div>
  );
}

export default StoreDetails;
