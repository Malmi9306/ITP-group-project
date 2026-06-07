import { useNavigate } from "react-router-dom";
import { useState } from "react";
//import bgImage from "../../assets/images/salary.jpg";

export default function SalesCalender() {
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
    navigate(`/sales/${selectedYear}/${month}`); 
  };

  return (
    <div
      className="min-h-screen flex flex-col justify-center items-center p-6"
      style={{ backgroundColor: "#E6F4EA" }}
    >
      <div className="bg-white/70 backdrop-blur-md shadow-lg rounded-lg p-8 w-full max-w-4xl">
        <h1 className="text-2xl font-bold mb-6 text-center text-green-700">
          🛒 Select a Month for Sales Report
        </h1>

        <div className="flex justify-center mb-6">
          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(Number(e.target.value))}
            className="border rounded px-3 py-2 text-lg font-semibold shadow-sm focus:outline-none focus:ring focus:ring-green-400"
          >
            {years.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </div>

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
                className={`cursor-pointer rounded-lg p-6 flex items-center justify-center text-lg font-semibold transition transform
                  ${
                    isFuture
                      ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                      : isCurrent
                      ? "bg-yellow-500 text-white shadow-lg scale-105"
                      : "bg-white shadow-md hover:bg-green-100 hover:scale-105"
                  }`}
              >
                {month}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
