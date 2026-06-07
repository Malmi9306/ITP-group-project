import React, { useState, useEffect } from "react";

const EmployeeForm = ({ onSubmit, selectedEmployee, onCancel }) => {
  const [formData, setFormData] = useState({
    employeeId: "",
    name: "",
    email: "",
    phone: "",
    department: "Farm",
    role: "",
    joinedDate: "",
    salary: "",
    status: "Active",
    address: "",
    notes: "",
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  useEffect(() => {
    if (selectedEmployee) {
      setFormData({
        ...selectedEmployee,
        joinedDate: selectedEmployee.joinedDate
          ? selectedEmployee.joinedDate.split("T")[0]
          : "",
      });
    }
  }, [selectedEmployee]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setTouched({ ...touched, [name]: true });
  };

  const handleBlur = (e) => {
    setTouched({ ...touched, [e.target.name]: true });
  };

  const validate = () => {
    let temp = {};
    if (!formData.employeeId.trim()) temp.employeeId = "Employee ID is required";
    if (!formData.name.trim()) temp.name = "Name is required";
    if (formData.email && !/\S+@\S+\.\S+/.test(formData.email))
      temp.email = "Invalid email format";
    if (!formData.phone) {
      temp.phone = "Phone number is required";
    } else if (!/^\d{10}$/.test(formData.phone)) {
      temp.phone = "Phone must be exactly 10 digits";
    }
    if (formData.salary && isNaN(formData.salary))
      temp.salary = "Salary must be a number";

    setErrors(temp);
    return Object.keys(temp).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    onSubmit(formData);
    if (!selectedEmployee) {
      setFormData({
        employeeId: "",
        name: "",
        email: "",
        phone: "",
        department: "Farm",
        role: "",
        joinedDate: "",
        salary: "",
        status: "Active",
        address: "",
        notes: "",
      });
    }
    setErrors({});
    setTouched({});
  };

  const getInputClass = (fieldName) => {
    const baseClass = "w-full rounded-xl border-2 px-4 py-3 transition-all duration-300 focus:outline-none focus:ring-4";
    if (errors[fieldName] && touched[fieldName]) {
      return `${baseClass} border-red-500 bg-red-50 focus:ring-red-200`;
    }
    return `${baseClass} border-blue-200 bg-white focus:border-blue-500 focus:ring-blue-200`;
  };

  return (
    <div className="bg-gradient-to-br from-white to-blue-50/50 rounded-2xl shadow-2xl border border-blue-200/50 p-8 mb-8">
      {/* Header */}
      <div className="text-center mb-8">
        
        <h2 className="text-3xl font-bold text-blue-900 mb-2">
          {selectedEmployee ? "Update Employee" : "Add New Employee"}
        </h2>
        <p className="text-blue-600">
          {selectedEmployee ? "Update employee information" : "Add a new employee to the system"}
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Employee ID */}
          <div>
            <label className="block text-blue-900 font-semibold mb-2 text-lg">
              Employee ID <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="employeeId"
              value={formData.employeeId}
              onChange={handleChange}
              onBlur={handleBlur}
              required
              disabled={!!selectedEmployee}
              className={`${getInputClass('employeeId')} ${selectedEmployee ? 'bg-gray-100 text-gray-600' : ''}`}
              placeholder="EMP001"
            />
            {errors.employeeId && touched.employeeId && (
              <p className="text-red-500 text-sm mt-2 flex items-center gap-1">
                 {errors.employeeId}
              </p>
            )}
          </div>

          {/* Name */}
          <div>
            <label className="block text-blue-900 font-semibold mb-2 text-lg">
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              onBlur={handleBlur}
              required
              className={getInputClass('name')}
              placeholder="John Doe"
            />
            {errors.name && touched.name && (
              <p className="text-red-500 text-sm mt-2 flex items-center gap-1">
                 {errors.name}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block text-blue-900 font-semibold mb-2 text-lg">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
              className={getInputClass('email')}
              placeholder="john@example.com"
            />
            {errors.email && touched.email && (
              <p className="text-red-500 text-sm mt-2 flex items-center gap-1">
                 {errors.email}
              </p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label className="block text-blue-900 font-semibold mb-2 text-lg">
              Phone <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={(e) => {
                const value = e.target.value.replace(/\D/g, "").slice(0, 10);
                setFormData({ ...formData, phone: value });
                setTouched({ ...touched, phone: true });
              }}
              onBlur={handleBlur}
              maxLength={10}
              className={getInputClass('phone')}
              placeholder="0771234567"
              required
            />
            {errors.phone && touched.phone && (
              <p className="text-red-500 text-sm mt-2 flex items-center gap-1">
                 {errors.phone}
              </p>
            )}
          </div>

          {/* Department */}
          <div>
            <label className="block text-blue-900 font-semibold mb-2 text-lg">Department</label>
            <select
              name="department"
              value={formData.department}
              onChange={handleChange}
              className="w-full rounded-xl border-2 border-blue-200 bg-white px-4 py-3 transition-all duration-300 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-200"
              required
            >
              <option value="Farm"> Farm</option>
              <option value="Villa"> Villa</option>
            </select>
          </div>

          {/* Role */}
          <div>
            <label className="block text-blue-900 font-semibold mb-2 text-lg">Role</label>
            <input
              type="text"
              name="role"
              value={formData.role}
              onChange={handleChange}
              className={getInputClass('role')}
              placeholder="Manager"
            />
          </div>

          {/* Joined Date */}
          <div>
            <label className="block text-blue-900 font-semibold mb-2 text-lg">Joined Date</label>
            <input
              type="date"
              name="joinedDate"
              value={formData.joinedDate}
              onChange={handleChange}
              className={getInputClass('joinedDate')}
            />
          </div>

          {/* Salary */}
          <div>
            <label className="block text-blue-900 font-semibold mb-2 text-lg">Salary</label>
            <input
              type="number"
              name="salary"
              min="1"
              value={formData.salary}
              onChange={handleChange}
              onBlur={handleBlur}
              className={getInputClass('salary')}
              placeholder="50000"
            />
            {errors.salary && touched.salary && (
              <p className="text-red-500 text-sm mt-2 flex items-center gap-1">
                 {errors.salary}
              </p>
            )}
          </div>

          {/* Status */}
          <div>
            <label className="block text-blue-900 font-semibold mb-2 text-lg">Status</label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full rounded-xl border-2 border-blue-200 bg-white px-4 py-3 transition-all duration-300 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-200"
            >
              <option value="Active"> Active</option>
              <option value="Inactive"> Inactive</option>
            </select>
          </div>

          {/* Address */}
          <div className="md:col-span-2">
            <label className="block text-blue-900 font-semibold mb-2 text-lg">Address</label>
            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              rows="3"
              className="w-full rounded-xl border-2 border-blue-200 bg-white px-4 py-3 transition-all duration-300 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-200"
              placeholder="Enter full address..."
            />
          </div>

          {/* Notes */}
          <div className="md:col-span-2">
            <label className="block text-blue-900 font-semibold mb-2 text-lg">Notes</label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              rows="3"
              className="w-full rounded-xl border-2 border-blue-200 bg-white px-4 py-3 transition-all duration-300 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-200"
              placeholder="Additional notes..."
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 mt-8 pt-6 border-t border-blue-200">
          <button
            type="submit"
            className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-4 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center gap-3"
          >
            <span>{selectedEmployee ? "🔄" : "➕"}</span>
            {selectedEmployee ? "Update Employee" : "Add Employee"}
          </button>
          {selectedEmployee && (
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 bg-gradient-to-r from-gray-500 to-gray-600 hover:from-gray-600 hover:to-gray-700 text-white font-bold py-4 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center gap-3"
            >
              
              Cancel Edit
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default EmployeeForm;