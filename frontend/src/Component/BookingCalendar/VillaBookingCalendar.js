import React, { useEffect, useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import axios from "axios";

const VillaBookingCalendar = ({ villaName }) => {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/bookings")
      .then((res) => setBookings(res.data))
      .catch((err) => console.error("Booking Fetch Error:", err));
  }, []);

  const getVillaBookings = () =>
    bookings.filter((b) => b.villaName === villaName);

  const isBooked = (date) => {
    const day = date.toLocaleDateString("en-CA"); // YYYY-MM-DD
    return getVillaBookings().some((b) => {
      const start = b.startDate.split("T")[0];
      const end = b.endDate.split("T")[0];
      return day >= start && day <= end;
    });
  };

  return (
    <div className="max-w-2xl mx-auto p-8">
      <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-3xl shadow-2xl shadow-blue-200/50 border border-blue-200 overflow-hidden">
        {/* Header Section */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-8 py-6 text-white">
          <h2 className="text-3xl font-bold mb-2">{villaName}</h2>
          <p className="text-blue-100 opacity-90">Booking Calendar</p>
        </div>

        {/* Calendar Container */}
        <div className="p-8">
          <Calendar
            tileClassName={({ date, view }) => {
              if (view !== 'month') return '';
              
              if (isBooked(date)) {
                return "bg-red-500 text-white font-semibold rounded-lg shadow-md hover:bg-red-600 transition-all duration-200 border border-red-600";
              }
              
              const today = new Date().toLocaleDateString("en-CA");
              const thisDay = date.toLocaleDateString("en-CA");
              if (today === thisDay) {
                return "bg-blue-500 text-white font-bold rounded-lg shadow-lg border-2 border-blue-300 transform scale-105";
              }
              
              return "text-blue-900 hover:bg-blue-50 hover:shadow-md transition-all duration-200 rounded-lg border border-transparent hover:border-blue-200";
            }}
            className="rounded-2xl border border-blue-300/30 shadow-lg bg-white"
            
            // Custom navigation styling
            navigationLabel={({ date, view, label }) => (
              <span className="text-blue-800 font-bold text-lg">
                {label}
              </span>
            )}
            
            // Custom navigation arrows
            nextLabel={
              <span className="text-blue-600 hover:text-blue-800 transition-colors duration-200 text-lg font-bold">
                ›
              </span>
            }
            prevLabel={
              <span className="text-blue-600 hover:text-blue-800 transition-colors duration-200 text-lg font-bold">
                ‹
              </span>
            }
          />

          {/* Legend */}
          <div className="mt-8 flex flex-wrap gap-6 justify-center items-center">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-blue-500 rounded border-2 border-blue-300"></div>
              <span className="text-blue-800 text-sm font-medium">Today</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-red-500 rounded border border-red-600"></div>
              <span className="text-blue-800 text-sm font-medium">Booked</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-white rounded border border-blue-300"></div>
              <span className="text-blue-800 text-sm font-medium">Available</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-blue-50 border-t border-blue-200 px-8 py-4">
          <p className="text-blue-600 text-sm text-center font-medium">
            Select available dates for your stay
          </p>
        </div>
      </div>
    </div>
  );
};

export default VillaBookingCalendar;