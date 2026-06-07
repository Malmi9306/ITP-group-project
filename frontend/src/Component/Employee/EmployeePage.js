import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";
import EmployeeForm from "./EmployeeForm";
import EmployeeTable from "./EmployeeTable";

const API_URL = "http://localhost:5000/employees";

const EmployeePage = () => {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState("");
  const [showError, setShowError] = useState("");
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);

  const showMessage = (message, type = "success") => {
    if (type === "success") {
      setShowSuccess(message);
      setTimeout(() => setShowSuccess(""), 3000);
    } else {
      setShowError(message);
      setTimeout(() => setShowError(""), 3000);
    }
  };

  const loadEmployees = useCallback(async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API_URL}?search=${search}`);
      setEmployees(res.data);
    } catch (err) {
      showMessage("Failed to load employees", "error");
    } finally {
      setLoading(false);
    }
  }, [search]);

  useEffect(() => {
    loadEmployees();
  }, [loadEmployees]);

  const handleAddOrUpdate = async (employee) => {
    try {
      if (selectedEmployee) {
        await axios.put(`${API_URL}/${selectedEmployee._id}`, employee);
        showMessage(`Employee "${employee.name}" updated successfully!`);
        setSelectedEmployee(null);
      } else {
        await axios.post(API_URL, employee);
        showMessage(`Employee "${employee.name}" added successfully!`);
      }
      loadEmployees();
    } catch (err) {
      showMessage("Failed to save employee. Please try again.", "error");
    }
  };

  const handleEdit = (employee) => {
    showMessage(`Editing employee: ${employee.name}`);
    setSelectedEmployee(employee);
  };

  const handleDelete = async (id, name) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      showMessage(`Employee "${name}" deleted successfully!`);
      loadEmployees();
    } catch (err) {
      showMessage("Failed to delete employee. Please try again.", "error");
    } finally {
      setShowDeleteConfirm(null);
    }
  };

  return (
    <>
      {/* Success Message Popup */}
      {showSuccess && (
        <div className="fixed top-4 right-4 z-50 animate-fade-in">
          <div className="bg-green-500 text-white px-6 py-3 rounded-lg shadow-2xl border border-green-600 flex items-center gap-3">
            <span className="text-lg">✅</span>
            <span className="font-semibold">{showSuccess}</span>
          </div>
        </div>
      )}

      {/* Error Message Popup */}
      {showError && (
        <div className="fixed top-4 right-4 z-50 animate-fade-in">
          <div className="bg-red-500 text-white px-6 py-3 rounded-lg shadow-2xl border border-red-600 flex items-center gap-3">
            <span className="text-lg">❌</span>
            <span className="font-semibold">{showError}</span>
          </div>
        </div>
      )}

      {/* Delete Confirmation Popup */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in">
          <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md mx-4 border border-red-200">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl text-red-600">⚠️</span>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                Confirm Deletion
              </h3>
              <p className="text-gray-600">
                Are you sure you want to delete{" "}
                <span className="font-semibold text-red-600">
                  "{showDeleteConfirm.name}"
                </span>
                ? This action cannot be undone.
              </p>
            </div>
            <div className="flex gap-4 justify-center">
              <button
                onClick={() => setShowDeleteConfirm(null)}
                className="px-6 py-3 bg-gray-500 text-white rounded-lg font-semibold hover:bg-gray-600 transition-all duration-200 shadow-lg"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(showDeleteConfirm.id, showDeleteConfirm.name)}
                className="px-6 py-3 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition-all duration-200 shadow-lg"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-blue-100 to-indigo-100 p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header Section */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl shadow-2xl px-8 py-8 mb-8 text-white">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="text-center md:text-left mb-6 md:mb-0">
                <h1 className="text-4xl font-bold mb-3 text-white">Employee Management</h1>
                <p className="text-blue-100 text-lg opacity-90">
                  Manage your farm and villa staff efficiently
                </p>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 border border-white/30">
                <p className="text-white font-semibold text-center">
                  <span className="text-2xl block">{employees.length}</span>
                  <span className="text-blue-100 text-sm">Total Employees</span>
                </p>
              </div>
            </div>
          </div>

          {/* Search Bar */}
          <div className="mb-8">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-blue-200/50 p-6">
              <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                <div className="flex-1 w-full">
                  <label className="block text-blue-900 font-semibold mb-2 text-lg">
                    🔍 Search Employees
                  </label>
                  <input
                    type="text"
                    placeholder="Search by Employee ID or Name..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full rounded-xl border-2 border-blue-200 bg-white px-4 py-3 text-lg focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-200 transition-all duration-300"
                  />
                </div>
                {loading && (
                  <div className="flex items-center gap-2 text-blue-700">
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
                    <span>Loading...</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Employee Form */}
          <EmployeeForm
            onSubmit={handleAddOrUpdate}
            selectedEmployee={selectedEmployee}
            onCancel={() => setSelectedEmployee(null)}
          />

          {/* Employee Table */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl border border-blue-200/50 p-6">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-blue-900 mb-2">Employee Directory</h2>
              <p className="text-blue-700">Manage your employee records</p>
            </div>
            
            <EmployeeTable
              employees={employees}
              onEdit={handleEdit}
              onDelete={(id, name) => setShowDeleteConfirm({ id, name })}
            />
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">
            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 text-center border border-blue-200 shadow-lg">
              <div className="text-2xl font-bold text-blue-900 mb-2">{employees.length}</div>
              <div className="text-blue-700 font-medium">Total Employees</div>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 text-center border border-blue-200 shadow-lg">
              <div className="text-2xl font-bold text-blue-900 mb-2">
                {employees.filter(emp => emp.department === "Farm").length}
              </div>
              <div className="text-blue-700 font-medium">Farm Staff</div>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 text-center border border-blue-200 shadow-lg">
              <div className="text-2xl font-bold text-blue-900 mb-2">
                {employees.filter(emp => emp.department === "Villa").length}
              </div>
              <div className="text-blue-700 font-medium">Villa Staff</div>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 text-center border border-blue-200 shadow-lg">
              <div className="text-2xl font-bold text-blue-900 mb-2">
                {employees.filter(emp => emp.status === "Active").length}
              </div>
              <div className="text-blue-700 font-medium">Active</div>
            </div>
          </div>
        </div>
      </div>

      {/* Add custom animations */}
      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
      `}</style>
    </>
  );
};

export default EmployeePage;