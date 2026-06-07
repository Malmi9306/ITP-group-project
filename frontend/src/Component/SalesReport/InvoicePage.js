import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import html2pdf from "html2pdf.js";

export default function InvoicePage() {
  const { year, month } = useParams();
  const navigate = useNavigate();
  const [sales, setSales] = useState([]);

  useEffect(() => {
    const fetchSales = async () => {
      const res = await axios.get(
        `http://localhost:5000/sales/${year}/${month}`
      );
      setSales(res.data);
    };
    fetchSales();
  }, [year, month]);

  const totalIncome = sales.reduce((sum, s) => sum + s.income, 0);

  const handleDownloadPDF = () => {
    const buttons = document.getElementById("invoice-buttons");
    const element = document.getElementById("invoice-section");

    if (!element) {
      console.error("invoice-section not found in DOM");
      return;
    }

    if (buttons) buttons.style.display = "none";

    const fileName = `sales_report_${year}_${month}.pdf`;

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
      })
      .catch((err) => console.error("PDF generation failed:", err));
  };

  return (
    <div
      id="invoice-section"
      className="min-h-screen p-10"
      style={{ backgroundColor: "#E6F4EA" }}
    >
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-[#1F4D3A] mb-2">
          🧾 Invoice Report
        </h1>
        <h2 className="text-lg text-[#3E7D55]">
          Month: <span className="font-semibold">{year}-{month}</span>
        </h2>
      </div>

      {/* Table */}
      <div className="bg-white/90 shadow-lg rounded-xl overflow-hidden border border-[#C8E6C9]">
        <table className="w-full text-sm text-left border-collapse">
          <thead className="bg-[#E8F5E9] text-[#1F4D3A] uppercase text-xs">
            <tr>
              <th className="border border-[#C8E6C9] px-4 py-3">Crop</th>
              <th className="border border-[#C8E6C9] px-4 py-3">Quantity (kg)</th>
              <th className="border border-[#C8E6C9] px-4 py-3">Unit Price (Rs.)</th>
              <th className="border border-[#C8E6C9] px-4 py-3">Income (Rs.)</th>
            </tr>
          </thead>
          <tbody>
            {sales.map((s) => (
              <tr
                key={s._id}
                className="border-b border-[#C8E6C9] hover:bg-[#F1F8F5] transition-colors"
              >
                <td className="px-4 py-3 text-[#3E7D55]">{s.cropName}</td>
                <td className="px-4 py-3 text-[#3E7D55]">{s.quantity}</td>
                <td className="px-4 py-3 text-[#3E7D55]">{s.unitPrice}</td>
                <td className="px-4 py-3 font-semibold text-[#1F4D3A]">
                  {s.income}
                </td>
              </tr>
            ))}
            <tr className="font-bold bg-[#E8F5E9]">
              <td
                colSpan="3"
                className="border border-[#C8E6C9] px-4 py-3 text-right text-[#1F4D3A]"
              >
                Total Income
              </td>
              <td className="border border-[#C8E6C9] px-4 py-3 text-[#4CAF50]">
                Rs. {totalIncome}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Buttons */}
      <div
        id="invoice-buttons"
        className="flex justify-between gap-4 mt-8"
      >
        <button
          onClick={() => navigate(-1)}
          className="bg-[#9E9E9E] hover:bg-[#757575] text-white font-medium px-6 py-2.5 rounded-md shadow-md transition"
        >
          ⬅ Back
        </button>

        <button
          onClick={handleDownloadPDF}
          className="bg-[#4CAF50] hover:bg-[#3E7D55] text-white font-medium px-6 py-2.5 rounded-md shadow-md transition"
        >
          📄 Download PDF
        </button>
      </div>
    </div>
  );
}
