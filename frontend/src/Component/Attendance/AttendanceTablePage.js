import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";

const API_URL = "http://localhost:5000/attendances";

export default function AttendanceTablePage() {
  const { date } = useParams();
  const navigate = useNavigate();
  const [employees, setEmployees] = useState([]);
  const [editingRow, setEditingRow] = useState(null);

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/employees/with-attendance/${date}`
        );

        const mapped = res.data.map((emp) => ({
          ...emp,
          otcHours: emp.attendance?.Shift_Time || "",
          totalHours: emp.attendance?.Total_hours_Worked || "",
          status: emp.attendance?.attendance_status || "Pending",
          saved: !!emp.attendance?._id,
          attendanceId: emp.attendance?._id || null,
        }));

        setEmployees(mapped);
      } catch (err) {
        toast.error("Failed to fetch employees");
      }
    };

    fetchEmployees();
  }, [date]);

  const handleChange = (index, field, value) => {
    const updated = [...employees];
    updated[index][field] = value;
    setEmployees(updated);
  };

  const saveEmployee = async (index) => {
    const emp = employees[index];

    const payload = {
      employee_Name: emp.name,
      employee_ID: emp.employeeId,
      Date: date,
      Check_in_Time: "09:00",
      Check_out_Time: "17:00",
      Total_hours_Worked: emp.totalHours || "0",
      Shift_Time: emp.otcHours || "0",
      attendance_status: emp.status || "Present",
    };

    try {
      let response;
      if (emp.attendanceId) {
        response = await axios.put(`${API_URL}/${emp.attendanceId}`, payload);
        toast.success(`Updated attendance for ${emp.name}`);
      } else {
        response = await axios.post(API_URL, payload);
        toast.success(`Saved attendance for ${emp.name}`);
      }

      const updated = [...employees];
      updated[index] = {
        ...emp,
        saved: true,
        attendanceId: response.data.attendances._id,
      };
      setEmployees(updated);
      setEditingRow(null);
    } catch (err) {
      toast.error("Failed to save attendance");
    }
  };

  const deleteEmployee = async (index) => {
    const emp = employees[index];
    if (!emp.attendanceId) return;

    try {
      await axios.delete(`${API_URL}/${emp.attendanceId}`);
      const updated = [...employees];
      updated[index] = {
        ...emp,
        saved: false,
        attendanceId: null,
        otcHours: "",
        totalHours: "",
        status: "Pending",
      };
      setEmployees(updated);
      toast.success(`Deleted attendance for ${emp.name} 🗑️`);
    } catch (err) {
      toast.error("Failed to delete attendance");
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col p-6"
      style={{ backgroundColor: "#E6F4EA" }}
    >
      <div className="max-w-6xl mx-auto w-full bg-white/80 backdrop-blur-md rounded-xl shadow-lg border border-[#C8E6C9] p-6 mt-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-[#1F4D3A]">
            📋 Attendance — {date}
          </h1>
          <div className="flex gap-3">
            <button
              onClick={() => navigate("/attendancedetails")}
              className="bg-[#9E9E9E] hover:bg-[#757575] w-[200px] text-white px-4 py-2 rounded-md transition"
            >
              ⬅ Back to Calendar
            </button>
            <button
              onClick={() => navigate(`/attendance-report/${date}`)}
              className="bg-[#4CAF50] hover:bg-[#3E7D55] w-[220px] text-white px-4 py-2 rounded-md transition"
            >
              📄 Get Attendance Report
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto bg-white/90 shadow-md rounded-xl border border-[#C8E6C9]">
          <table className="w-full text-sm text-left border-collapse">
            <thead className="bg-[#E8F5E9] text-[#1F4D3A] uppercase text-xs">
              <tr>
                <th className="px-4 py-3">Employee Name</th>
                <th className="px-4 py-3">OTC Hours</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Total Hours</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((emp, index) => (
                <tr
                  key={emp.employeeId}
                  className="border-b border-[#C8E6C9] hover:bg-[#F1F8F5] transition-colors"
                >
                  {/* Name */}
                  <td className="px-4 py-3 text-[#3E7D55]">{emp.name}</td>

                  {/* OTC Hours */}
                  <td className="px-4 py-3 text-[#3E7D55]">
                    {editingRow === index ? (
                      <input
                        type="number"
                        value={emp.otcHours}
                        onChange={(e) =>
                          handleChange(index, "otcHours", e.target.value)
                        }
                        className="border border-[#3E7D55] rounded px-2 py-1 w-full focus:ring-2 focus:ring-[#4CAF50] outline-none"
                      />
                    ) : (
                      emp.otcHours || "-"
                    )}
                  </td>

                  {/* Status */}
                  <td className="px-4 py-3">
                    {editingRow === index ? (
                      <select
                        value={emp.status}
                        onChange={(e) =>
                          handleChange(index, "status", e.target.value)
                        }
                        className="border border-[#3E7D55] rounded px-2 py-1 w-full focus:ring-2 focus:ring-[#4CAF50] outline-none"
                      >
                        <option>Present</option>
                        <option>Pending</option>
                        <option>Leave</option>
                      </select>
                    ) : (
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold
                          ${
                            emp.status === "Present"
                              ? "bg-[#C8E6C9] text-[#1F4D3A]"
                              : emp.status === "Leave"
                              ? "bg-[#FFCDD2] text-[#C62828]"
                              : "bg-[#FFF9C4] text-[#F57F17]"
                          }`}
                      >
                        {emp.status}
                      </span>
                    )}
                  </td>

                  {/* Total Hours */}
                  <td className="px-4 py-3 text-[#3E7D55]">
                    {editingRow === index ? (
                      <input
                        type="number"
                        value={emp.totalHours}
                        onChange={(e) =>
                          handleChange(index, "totalHours", e.target.value)
                        }
                        className="border border-[#3E7D55] rounded px-2 py-1 w-full focus:ring-2 focus:ring-[#4CAF50] outline-none"
                      />
                    ) : (
                      emp.totalHours || "-"
                    )}
                  </td>

                  {/* Actions */}
                  <td className="px-4 py-3 flex gap-2">
                    {editingRow === index ? (
                      <button
                        onClick={() => saveEmployee(index)}
                        className="bg-[#4CAF50] hover:bg-[#3E7D55] text-white px-3 py-1 rounded transition"
                      >
                        Save
                      </button>
                    ) : (
                      <>
                        <button
                          onClick={() => setEditingRow(index)}
                          className="bg-[#FFD54F] hover:bg-[#FFC107] text-[#1F4D3A] px-3 py-1 rounded transition"
                        >
                          Edit
                        </button>
                        {emp.saved && (
                          <button
                            onClick={() => deleteEmployee(index)}
                            className="bg-[#E53935] hover:bg-[#C62828] text-white px-3 py-1 rounded transition"
                          >
                            Delete
                          </button>
                        )}
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
