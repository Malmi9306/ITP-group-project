import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import html2pdf from "html2pdf.js";
import { toast } from "react-hot-toast";

export default function AttendanceReportPage() {
  const { date } = useParams();
  const navigate = useNavigate();
  const [attendances, setAttendances] = useState([]);

  useEffect(() => {
    const fetchAttendances = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/employees/with-attendance/${date}`
        );
        setAttendances(res.data);
      } catch (err) {
        console.error("Failed to fetch attendance report:", err);
        toast.error("Failed to load attendance report");
      }
    };
    fetchAttendances();
  }, [date]);

  // ✅ Summary counts
  const totalPresent = attendances.filter(
    (a) => a.attendance?.attendance_status === "Present"
  ).length;
  const totalLeave = attendances.filter(
    (a) => a.attendance?.attendance_status === "Leave"
  ).length;
  const totalPending = attendances.filter(
    (a) => a.attendance?.attendance_status === "Pending"
  ).length;

  const handleDownloadPDF = () => {
    const element = document.getElementById("attendance-report");
    const buttons = document.getElementById("report-buttons");

    if (!element) {
      console.error("❌ Report section not found");
      return;
    }

    if (buttons) buttons.style.display = "none"; // hide buttons during PDF creation

    const fileName = `attendance_report_${date}.pdf`;

    const options = {
      margin: 10,
      filename: fileName,
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
    };

    html2pdf()
      .from(element)
      .set(options)
      .save()
      .then(() => {
        if (buttons) buttons.style.display = "flex";
        toast.success("PDF downloaded successfully!");
      })
      .catch(() => toast.error("Failed to generate PDF"));
  };

  return (
    <div
      className="min-h-screen flex justify-center items-start p-8"
      style={{ backgroundColor: "#E6F4EA" }}
    >
      <div
        id="attendance-report"
        className="w-full max-w-5xl bg-white/90 backdrop-blur-md rounded-xl shadow-lg border border-[#C8E6C9] p-8"
      >
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-[#1F4D3A] mb-2">
            📋 Attendance Report
          </h1>
          <h2 className="text-lg text-[#3E7D55]">Date: {date}</h2>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left border-collapse border border-[#C8E6C9] rounded-lg">
            <thead className="bg-[#E8F5E9] text-[#1F4D3A] uppercase text-xs">
              <tr>
                <th className="border border-[#C8E6C9] px-4 py-3">
                  Employee Name
                </th>
                <th className="border border-[#C8E6C9] px-4 py-3">
                  Department
                </th>
                <th className="border border-[#C8E6C9] px-4 py-3">
                  Shift Time (OTC)
                </th>
                <th className="border border-[#C8E6C9] px-4 py-3">
                  Total Work Hours
                </th>
                <th className="border border-[#C8E6C9] px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {attendances.map((a) => (
                <tr
                  key={a._id}
                  className="border-b border-[#C8E6C9] hover:bg-[#F1F8F5] transition"
                >
                  <td className="border border-[#C8E6C9] px-4 py-2 text-[#3E7D55]">
                    {a.name}
                  </td>
                  <td className="border border-[#C8E6C9] px-4 py-2 text-[#3E7D55]">
                    {a.department || "-"}
                  </td>
                  <td className="border border-[#C8E6C9] px-4 py-2 text-[#3E7D55]">
                    {a.attendance?.Shift_Time || "0"}
                  </td>
                  <td className="border border-[#C8E6C9] px-4 py-2 text-[#3E7D55]">
                    {a.attendance?.Total_hours_Worked || "0"}
                  </td>
                  <td className="border border-[#C8E6C9] px-4 py-2">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold
                        ${
                          a.attendance?.attendance_status === "Present"
                            ? "bg-[#C8E6C9] text-[#1F4D3A]"
                            : a.attendance?.attendance_status === "Leave"
                            ? "bg-[#FFCDD2] text-[#C62828]"
                            : "bg-[#FFF9C4] text-[#F57F17]"
                        }`}
                    >
                      {a.attendance?.attendance_status || "Pending"}
                    </span>
                  </td>
                </tr>
              ))}

              {/* Summary row */}
              <tr className="font-bold bg-[#E8F5E9] text-[#1F4D3A]">
                <td
                  colSpan="5"
                  className="border border-[#C8E6C9] px-4 py-3 text-center"
                >
                  <span className="text-[#1F4D3A]">
                    ✅ Present: {totalPresent}
                  </span>{" "}
                  |{" "}
                  <span className="text-[#C62828]">
                    ❌ Leave: {totalLeave}
                  </span>{" "}
                  |{" "}
                  <span className="text-[#F57F17]">
                    ⏳ Pending: {totalPending}
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Buttons */}
        <div
          id="report-buttons"
          className="flex justify-between gap-4 mt-8"
        >
          <button
            onClick={() => navigate(-1)}
            className="bg-[#9E9E9E] hover:bg-[#757575] text-white px-6 py-2 rounded-md shadow-md transition"
          >
            ⬅ Back
          </button>
          <button
            onClick={handleDownloadPDF}
            className="bg-[#4CAF50] hover:bg-[#3E7D55] text-white px-6 py-2 rounded-md shadow-md transition"
          >
            📄 Download PDF
          </button>
        </div>
      </div>
    </div>
  );
}
