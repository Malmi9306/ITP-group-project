import { useNavigate } from "react-router-dom";
import { useState } from "react";
//import bgImage from "../../assets/images/salary.jpeg";

export default function MonthCalendar() {
  const navigate = useNavigate();
  const currentDate = new Date();
  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth();

  const [selectedYear, setSelectedYear] = useState(currentYear);
  const years = Array.from({ length: 6 }, (_, i) => currentYear - i);

  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const handleMonthClick = (monthIndex) => {
    if (selectedYear === currentYear && monthIndex > currentMonth) return;

    const month = (monthIndex + 1).toString().padStart(2, "0");
    navigate(`/salary/${selectedYear}/${month}`);
  };

  return (
    <div
      className="min-h-screen flex flex-col justify-center items-center p-6"
      style={{ backgroundColor: "#E6F4EA" }}
    >
      {/* Back Button */}
      <div className="w-full max-w-4xl mb-6">
        <button
          onClick={() => navigate("/admin-page")}
          className="inline-flex items-center gap-2 px-6 py-3 bg-white text-blue-800 rounded-xl font-semibold shadow-lg hover:bg-blue-50 transition-all duration-300 border border-blue-200 hover:border-blue-300 hover:shadow-xl"
        >
          <span>←</span>
          Back to Admin Dashboard
        </button>
      </div>

      <div className="bg-white/80 backdrop-blur-md shadow-2xl rounded-2xl p-8 w-full max-w-4xl border border-blue-200">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl text-white">💰</span>
          </div>
          <h1 className="text-3xl font-bold mb-2 text-blue-800">
            Salary Report Generator
          </h1>
          <p className="text-blue-600 text-lg">
            Select a month to generate salary reports
          </p>
        </div>

        {/* Year Selection */}
        <div className="flex justify-center mb-8">
          <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl p-4 border border-blue-200">
            <label className="block text-blue-700 font-semibold mb-2 text-center">
              Select Year
            </label>
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(Number(e.target.value))}
              className="border-2 border-blue-300 rounded-xl px-6 py-3 text-lg font-semibold shadow-lg focus:outline-none focus:ring-4 focus:ring-blue-200 focus:border-blue-500 bg-white transition-all duration-200"
            >
              {years.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Months Grid */}
        <div className="grid grid-cols-3 gap-4">
          {months.map((month, index) => {
            const isFuture =
              selectedYear === currentYear && index > currentMonth;
            const isCurrent =
              selectedYear === currentYear && index === currentMonth;

            return (
              <div
                key={month}
                onClick={() => handleMonthClick(index)}
                className={`cursor-pointer rounded-xl p-6 flex items-center justify-center text-lg font-semibold transition-all duration-300 transform border-2
                  ${
                    isFuture
                      ? "bg-gray-100 text-gray-400 cursor-not-allowed border-gray-300"
                      : isCurrent
                        ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-2xl scale-105 border-blue-600"
                        : "bg-white text-blue-800 shadow-lg hover:bg-blue-50 hover:scale-105 hover:shadow-xl border-blue-200 hover:border-blue-400"
                  }`}
              >
                {month}
              </div>
            );
          })}
        </div>

        {/* Legend */}
        <div className="mt-8 flex justify-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-gradient-to-r from-blue-500 to-blue-600 rounded border-2 border-blue-600"></div>
            <span className="text-blue-700 text-sm font-medium">Current Month</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-white rounded border-2 border-blue-300"></div>
            <span className="text-blue-700 text-sm font-medium">Available</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-gray-100 rounded border-2 border-gray-300"></div>
            <span className="text-blue-700 text-sm font-medium">Future Month</span>
          </div>
        </div>
      </div>
    </div>
  );
}