import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-hot-toast";

const API_URL = "http://localhost:5000/salary";

export default function SalaryTablePage() {
  const { year, month } = useParams();
  const navigate = useNavigate();

  const [employees, setEmployees] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [modalData, setModalData] = useState({ otRate: "", normalRate: "" });
  const [selectedIndex, setSelectedIndex] = useState(null);

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/employees/with-attendance/${year}/${month}`
        );

        const mapped = res.data.map((emp) => ({
          ...emp,
          otHours: emp.summary?.otHours || 0,
          normalHours: emp.summary?.normalHours || 0,
          netSalary: emp.salary?.Netsalary || 0,
          otRate: emp.salary?.otRate || 0,
          normalRate: emp.salary?.normalRate || 0,
          status: emp.salary?.paymentstatus || "Pending",
          saved: !!emp.salary?._id,
          salaryId: emp.salary?._id || null,
        }));

        setEmployees(mapped);
      } catch (err) {
        console.error("Failed to fetch salary data", err);
      }
    };

    fetchEmployees();
  }, [year, month]);

  const validateSalaryModal = (modalData) => {
    const errors = {};

    if (!modalData.otRate || Number(modalData.otRate) <= 0)
      errors.otRate = "Enter a valid OT rate.";

    if (!modalData.normalRate || Number(modalData.normalRate) <= 0)
      errors.normalRate = "Enter a valid normal rate.";

    return errors;
  };

  const handleSaveSalary = async () => {
    const emp = employees[selectedIndex];
    const otRate = Number(modalData.otRate || 0);
    const normalRate = Number(modalData.normalRate || 0);

    const netSalary = emp.otHours * otRate + emp.normalHours * normalRate;

    const payload = {
      EmployeeID: emp.employeeId,
      Attendance: parseInt(`${year}${month}`),
      BasicSalary: 0,
      Hours: emp.normalHours,
      Netsalary: netSalary,
      paymentstatus: modalData.paymentstatus || emp.status,
      otRate,
      normalRate,
    };

    try {
      let response;
      if (emp.salaryId) {
        response = await axios.put(`${API_URL}/${emp.salaryId}`, payload);
      } else {
        response = await axios.post(API_URL, payload);
      }

      const updated = [...employees];
      updated[selectedIndex] = {
        ...emp,
        netSalary,
        saved: true,
        status: response.data.salary.paymentstatus,
        salaryId: response.data.salary._id,
        otRate,
        normalRate,
      };
      toast.success('Salary added successful.');
      setEmployees(updated);
      setShowModal(false);
    } catch (err) {
      console.error("Save salary failed:", err);
    }
  };

  const handleDelete = async (index) => {
    const emp = employees[index];
    if (!emp.salaryId) return;

    try {
      await axios.delete(`${API_URL}/${emp.salaryId}`);
      const updated = [...employees];
      updated[index] = {
        ...emp,
        netSalary: 0,
        saved: false,
        salaryId: null,
        status: "Pending",
      };
      setEmployees(updated);
      toast.success('Salary delete successful');
    } catch (err) {
      console.error("Delete salary failed:", err);
    }
  };
  console.log(modalData);

  return (
    <div
      className="min-h-screen p-6 flex flex-col"
      style={{ backgroundColor: "#E6F4EA" }}
    >
      <div className="bg-white/80 backdrop-blur-md rounded-xl shadow-lg p-6 max-w-6xl mx-auto w-full border border-[#C8E6C9]">
        {/* Header */}
        <div className="flex justify-between mb-6 items-center">
          <h1 className="text-2xl font-bold text-[#1F4D3A]">
            💰 Salary Report — {year}-{month}
          </h1>
          <button
            onClick={() => navigate("/salarydetails")}
            className="bg-[#9E9E9E] hover:bg-[#757575] text-white w-[200px] px-2 py-2 rounded transition"
          >
            ⬅ Back to Months
          </button>
        </div>

        {/* Salary Table */}
        <div className="bg-white/90 shadow-md rounded-xl overflow-x-auto border border-[#C8E6C9]">
          <table className="w-full text-sm text-left border-collapse">
            <thead className="bg-[#E8F5E9] text-[#1F4D3A] uppercase text-xs">
              <tr>
                <th className="px-4 py-3">Employee</th>
                <th className="px-4 py-3">OT Hours</th>
                <th className="px-4 py-3">Normal Hours</th>
                <th className="px-4 py-3">Net Salary</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((emp, index) => (
                <tr
                  key={emp.employeeId}
                  className="border-b border-[#C8E6C9] hover:bg-[#F1F8F5] transition-colors"
                >
                  <td className="px-4 py-3 text-[#3E7D55]">{emp.name}</td>
                  <td className="px-4 py-3 text-[#3E7D55]">{emp.otHours}</td>
                  <td className="px-4 py-3 text-[#3E7D55]">
                    {emp.normalHours}
                  </td>
                  <td className="px-4 py-3 font-semibold text-[#1F4D3A]">
                    Rs. {emp.netSalary}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold
                        ${
                          emp.status === "Paid"
                            ? "bg-[#C8E6C9] text-[#1F4D3A]"
                            : emp.status === "Unpaid"
                              ? "bg-[#FFCDD2] text-[#C62828]"
                              : "bg-[#FFF9C4] text-[#F57F17]"
                        }`}
                    >
                      {emp.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 flex gap-2">
                    {!emp.saved ? (
                      <button
                        onClick={() => {
                          setSelectedIndex(index);
                          setModalData({
                            otRate: "",
                            normalRate: "",
                            paymentstatus: emp.status || "Pending",
                          });
                          setShowModal(true);
                        }}
                        disabled={emp.otHours === 0 && emp.normalHours === 0}
                        className={`px-3 py-1 rounded text-white transition ${
                          emp.otHours === 0 && emp.normalHours === 0
                            ? "bg-gray-400 cursor-not-allowed"
                            : "bg-[#4CAF50] hover:bg-[#3E7D55]"
                        }`}
                      >
                        Calc
                      </button>
                    ) : (
                      <>
                        <button
                          onClick={() => {
                            setSelectedIndex(index);
                            setModalData({
                              otRate: emp.otRate || 0,
                              normalRate: emp.normalRate || 0,
                              paymentstatus: emp.status || "Pending",
                            });
                            setShowModal(true);
                          }}
                          className="bg-[#FFD54F] hover:bg-[#FFC107] text-[#1F4D3A] px-3 py-1 rounded transition"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(index)}
                          className="bg-[#E53935] hover:bg-[#C62828] text-white px-3 py-1 rounded transition"
                        >
                          Delete
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white rounded-xl shadow-xl p-6 w-96 border border-[#C8E6C9]">
            <h2 className="text-lg font-bold text-[#1F4D3A] mb-4">
              Set Salary & Status
            </h2>

            {/* OT Rate */}
            <label className="block mb-2 text-[#3E7D55] font-medium">
              OT Rate
            </label>
            <input
              type="number"
              value={modalData.otRate}
              onChange={(e) =>
                setModalData({
                  ...modalData,
                  otRate: e.target.value,
                  errors: { ...modalData.errors, otRate: "" },
                })
              }
              className={`w-full border rounded px-3 py-2 mb-2 focus:ring-2 focus:ring-[#4CAF50] ${
                modalData.errors?.otRate
                  ? "border-[#E53935]"
                  : "border-[#3E7D55]"
              }`}
            />
            {modalData.errors?.otRate && (
              <p className="text-[#E53935] text-xs mb-2">
                {modalData.errors.otRate}
              </p>
            )}

            {/* Normal Hour Rate */}
            <label className="block mb-2 text-[#3E7D55] font-medium">
              Normal Hour Rate
            </label>
            <input
              type="number"
              value={modalData.normalRate}
              onChange={(e) =>
                setModalData({
                  ...modalData,
                  normalRate: e.target.value,
                  errors: { ...modalData.errors, normalRate: "" },
                })
              }
              className={`w-full border rounded px-3 py-2 mb-2 focus:ring-2 focus:ring-[#4CAF50] ${
                modalData.errors?.normalRate
                  ? "border-[#E53935]"
                  : "border-[#3E7D55]"
              }`}
            />
            {modalData.errors?.normalRate && (
              <p className="text-[#E53935] text-xs mb-2">
                {modalData.errors.normalRate}
              </p>
            )}

            {/* Payment Status */}
            <label className="block mb-2 text-[#3E7D55] font-medium">
              Payment Status
            </label>
            <select
              value={modalData.paymentstatus || "Pending"}
              onChange={(e) =>
                setModalData({ ...modalData, paymentstatus: e.target.value })
              }
              className="w-full border border-[#3E7D55] rounded px-3 py-2 mb-4 focus:ring-2 focus:ring-[#4CAF50] focus:outline-none"
            >
              <option value="Paid">Paid</option>
              <option value="Unpaid">Unpaid</option>
              <option value="Pending">Pending</option>
            </select>

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 bg-[#9E9E9E] hover:bg-[#757575] text-white rounded transition"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  const errors = validateSalaryModal(modalData);
                  if (Object.keys(errors).length > 0) {
                    setModalData((prev) => ({ ...prev, errors }));
                    return;
                  }
                  handleSaveSalary();
                }}
                className="px-4 py-2 bg-[#4CAF50] hover:bg-[#3E7D55] text-white rounded transition"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}