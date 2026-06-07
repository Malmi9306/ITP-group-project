import React from "react";

const EmployeeTable = ({ employees, onEdit, onDelete }) => {
  const getStatusBadge = (status) => {
    return status === "Active" 
      ? "bg-green-100 text-green-800 border-green-200"
      : "bg-red-100 text-red-800 border-red-200";
  };

  const getDepartmentBadge = (department) => {
    return department === "Farm"
      ? "bg-orange-100 text-orange-800 border-orange-200"
      : "bg-purple-100 text-purple-800 border-purple-200";
  };

  return (
    <div className="overflow-x-auto rounded-2xl border border-blue-200 shadow-lg">
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
            <th className="p-4 text-left font-bold text-sm uppercase">Employee ID</th>
            <th className="p-4 text-left font-bold text-sm uppercase">Name</th>
            <th className="p-4 text-left font-bold text-sm uppercase">Contact</th>
            <th className="p-4 text-left font-bold text-sm uppercase">Department</th>
            <th className="p-4 text-left font-bold text-sm uppercase">Role</th>
            <th className="p-4 text-left font-bold text-sm uppercase">Joined</th>
            <th className="p-4 text-left font-bold text-sm uppercase">Salary</th>
            <th className="p-4 text-left font-bold text-sm uppercase">Status</th>
            <th className="p-4 text-center font-bold text-sm uppercase">Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.length > 0 ? (
            employees.map((emp, index) => (
              <tr
                key={emp._id}
                className={`border-b border-blue-100 transition-all duration-300 hover:bg-blue-50/50 ${
                  index % 2 === 0 ? 'bg-white' : 'bg-blue-50/30'
                }`}
              >
                <td className="p-4 font-semibold text-blue-900">
                  <div className="flex items-center gap-2">
                    
                    {emp.employeeId}
                  </div>
                </td>
                <td className="p-4">
                  <div className="font-semibold text-gray-800">{emp.name}</div>
                </td>
                <td className="p-4">
                  <div className="space-y-1">
                    {emp.email && (
                      <div className="text-sm text-gray-600 flex items-center gap-1">
                        
                        {emp.email}
                      </div>
                    )}
                    <div className="text-sm text-gray-600 flex items-center gap-1">
                      
                      {emp.phone}
                    </div>
                  </div>
                </td>
                <td className="p-4">
                  <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold border ${getDepartmentBadge(emp.department)}`}>
                    {emp.department === "Farm" }
                    {emp.department}
                  </span>
                </td>
                <td className="p-4 text-gray-700">{emp.role || "-"}</td>
                <td className="p-4 text-gray-700">
                  {emp.joinedDate ? (
                    <div className="flex items-center gap-1">
                      
                      {emp.joinedDate.split("T")[0]}
                    </div>
                  ) : (
                    "-"
                  )}
                </td>
                <td className="p-4">
                  {emp.salary ? (
                    <span className="font-semibold text-green-600">
                      Rs. {parseInt(emp.salary).toLocaleString()}
                    </span>
                  ) : (
                    "-"
                  )}
                </td>
                <td className="p-4">
                  <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold border ${getStatusBadge(emp.status)}`}>
                    {emp.status === "Active" }
                    {emp.status}
                  </span>
                </td>
                <td className="p-4">
                  <div className="flex gap-2 justify-center">
                    <button
                      onClick={() => onEdit(emp)}
                      className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-white px-4 py-2 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 flex items-center gap-2"
                    >
                      
                      Edit
                    </button>
                    <button
                      onClick={() => onDelete(emp._id, emp.name)}
                      className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white px-4 py-2 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 flex items-center gap-2"
                    >
                      
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="9" className="p-8 text-center">
                <div className="flex flex-col items-center justify-center text-gray-500">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                    
                  </div>
                  <h3 className="text-lg font-semibold mb-2">No Employees Found</h3>
                  <p>Add your first employee to get started</p>
                </div>
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default EmployeeTable;