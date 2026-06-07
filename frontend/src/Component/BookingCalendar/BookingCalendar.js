import React, { useEffect, useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import jsPDF from "jspdf";

const BookingCalendar = () => {
  const [bookings, setBookings] = useState([]);
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [loading, setLoading] = useState(false);
  const [pdfLoading, setPdfLoading] = useState(false);
  const navigate = useNavigate();

  const villas = ["Family Bungalow", "Premium Chalet", "Deluxe Chalet"];

  useEffect(() => {
    const fetchBookings = async () => {
      setLoading(true);
      try {
        const res = await axios.get("http://localhost:5000/api/bookings");
        setBookings(res.data);
      } catch (err) {
        console.error("Booking Fetch Error:", err);
        alert("Failed to load bookings. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, []);

  const normalizeDate = (date) => new Date(date.getFullYear(), date.getMonth(), date.getDate());

  const getMonthlyBookingsForVilla = (villaName) => {
    const villaBookings = bookings.filter((b) => b.villaName === villaName);
    const start = new Date(selectedYear, selectedMonth - 1, 1);
    const end = new Date(selectedYear, selectedMonth, 0);
    return villaBookings.filter((b) => {
      const s = normalizeDate(new Date(b.startDate));
      const e = normalizeDate(new Date(b.endDate));
      return s <= end && e >= start;
    });
  };

  const isBooked = (date, villaName) => {
    const monthlyBookings = getMonthlyBookingsForVilla(villaName);
    const dateStr = normalizeDate(date).toISOString().split("T")[0];
    for (let b of monthlyBookings) {
      let current = normalizeDate(new Date(b.startDate));
      const end = normalizeDate(new Date(b.endDate));
      while (current <= end) {
        if (current.toISOString().split("T")[0] === dateStr) return b._id;
        current.setDate(current.getDate() + 1);
      }
    }
    return false;
  };

  const calculateTotalDays = (startDate, endDate) => {
    const start = normalizeDate(new Date(startDate));
    const end = normalizeDate(new Date(endDate));
    const diff = end.getTime() - start.getTime();
    return Math.floor(diff / (1000 * 3600 * 24)) + 1;
  };

  // ADVANCED PDF Report with Professional Header and Footer
  const downloadReportPDF = async (villaName) => {
    setPdfLoading(true);
    try {
      const res = await axios.get("http://localhost:5000/api/bookings/report/monthly", {
        params: { 
          villaName, 
          month: selectedMonth, 
          year: selectedYear 
        }
      });

      const monthlyBookings = res.data;
      
      if (!monthlyBookings || monthlyBookings.length === 0) {
        alert(`No bookings found for ${villaName} in ${selectedMonth}/${selectedYear}`);
        return;
      }

      // Create PDF
      const doc = new jsPDF();
      const pageWidth = doc.internal.pageSize.width;
      const pageHeight = doc.internal.pageSize.height;
      const margin = 15;
      
      // Colors - Blue theme
      const primaryColor = [41, 128, 185];    // #2980B9
      const secondaryColor = [52, 152, 219];  // #3498DB
      const accentColor = [26, 82, 118];      // #1A5276
      const lightBlue = [236, 240, 241];      // #ECF0F1
      const textColor = [44, 62, 80];         // #2C3E50

      let currentY = margin;

      // Function to add header
      const addHeader = () => {
        // Main header with background
        doc.setFillColor(...primaryColor);
        doc.rect(0, 0, pageWidth, 40, 'F');
        
        // FIXED: Use simple text without special characters
        doc.setTextColor(255, 255, 255);
        doc.setFontSize(20);
        doc.setFont(undefined, 'bold');
        doc.text("Na Sewana Villa and Farm", pageWidth / 2, 20, { align: 'center' });
        
        // Tagline (also simplified)
        doc.setFontSize(10);
        doc.setFont(undefined, 'normal');
        doc.text("Luxury Stay Experience in Nature", pageWidth / 2, 28, { align: 'center' });
        
        // Report title
        doc.setTextColor(...textColor);
        doc.setFontSize(16);
        doc.setFont(undefined, 'bold');
        doc.text(`${villaName} - Monthly Booking Report`, pageWidth / 2, 50, { align: 'center' });
        
        currentY = 65;
      };

      // Function to add footer
      const addFooter = (pageNumber) => {
        const footerY = pageHeight - 20;
        
        // Footer line
        doc.setDrawColor(...primaryColor);
        doc.setLineWidth(0.5);
        doc.line(margin, footerY - 5, pageWidth - margin, footerY - 5);
        
        // FIXED: Simplified footer text
        doc.setTextColor(...textColor);
        doc.setFontSize(8);
        doc.setFont(undefined, 'normal');
        doc.text(`Na Sewana Villa and Farm - Booking Report`, margin, footerY);
        doc.text(`Page ${pageNumber}`, pageWidth - margin, footerY, { align: 'right' });
        
        // Contact info (simplified)
        doc.setFontSize(7);
        doc.setTextColor(100, 100, 100);
        doc.text(`Phone: +94 77 123 4567 | Email: info@nasewana.lk`, pageWidth / 2, footerY + 5, { align: 'center' });
      };

      // Function to add page
      const addNewPage = (pageNumber) => {
        doc.addPage();
        currentY = margin;
        addHeader();
        addFooter(pageNumber);
      };

      // Start first page
      addHeader();
      addFooter(1);

      // Report details section
      doc.setFillColor(...lightBlue);
      doc.rect(margin, currentY, pageWidth - 2 * margin, 30, 'F');
      
      doc.setTextColor(...textColor);
      doc.setFontSize(10);
      
      const monthName = new Date(selectedYear, selectedMonth - 1).toLocaleString("default", {
        month: "long",
      });

      // Report info
      doc.setFont(undefined, 'bold');
      doc.text("Report Period:", margin + 5, currentY + 8);
      doc.text("Generated On:", margin + 5, currentY + 16);
      doc.text("Total Bookings:", margin + 5, currentY + 24);
      
      doc.setFont(undefined, 'normal');
      doc.text(`${monthName} ${selectedYear}`, margin + 35, currentY + 8);
      doc.text(new Date().toLocaleDateString(), margin + 35, currentY + 16);
      doc.text(monthlyBookings.length.toString(), margin + 35, currentY + 24);

      // Villa info
      const rightX = pageWidth / 2 + 20;
      doc.setFont(undefined, 'bold');
      doc.text("Villa:", rightX, currentY + 8);
      doc.text("Report ID:", rightX, currentY + 16);
      doc.text("Status:", rightX, currentY + 24);
      
      doc.setFont(undefined, 'normal');
      doc.text(villaName, rightX + 20, currentY + 8);
      doc.text(`NSVF-${selectedYear}${selectedMonth.toString().padStart(2, '0')}`, rightX + 20, currentY + 16);
      
      // Status
      const totalDaysBooked = monthlyBookings.reduce((sum, b) => sum + calculateTotalDays(b.startDate, b.endDate), 0);
      const daysInMonth = new Date(selectedYear, selectedMonth, 0).getDate();
      const occupancyRate = (totalDaysBooked / daysInMonth) * 100;
      
      let statusText = "Low";
      if (occupancyRate > 70) statusText = "High";
      else if (occupancyRate > 40) statusText = "Medium";
      
      doc.text(`${statusText} (${occupancyRate.toFixed(1)}% occupancy)`, rightX + 20, currentY + 24);

      currentY += 40;

      // Table headers (simplified column names)
      const tableHeaders = ["No.", "Guest Name", "Check-In", "Check-Out", "Nights", "Notes"];
      const colWidths = [15, 45, 35, 35, 20, pageWidth - margin * 2 - 15 - 45 - 35 - 35 - 20 - 10];

      // Draw table header
      doc.setFillColor(...accentColor);
      doc.rect(margin, currentY, pageWidth - 2 * margin, 12, 'F');
      
      let x = margin;
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(9);
      doc.setFont(undefined, 'bold');
      
      tableHeaders.forEach((header, i) => {
        doc.text(header, x + 3, currentY + 8);
        x += colWidths[i];
      });

      currentY += 15;

      // Table data
      doc.setTextColor(...textColor);
      doc.setFontSize(8);
      doc.setFont(undefined, 'normal');

      monthlyBookings.forEach((booking, index) => {
        // Check if need new page
        if (currentY > pageHeight - 50) {
          addNewPage(2);
        }

        // Alternate row colors
        if (index % 2 === 0) {
          doc.setFillColor(...lightBlue);
          doc.rect(margin, currentY, pageWidth - 2 * margin, 10, 'F');
        }

        const totalDays = calculateTotalDays(booking.startDate, booking.endDate);
        const nights = totalDays - 1;
        
        const rowData = [
          (index + 1).toString(),
          booking.customerName || "N/A",
          new Date(booking.startDate).toLocaleDateString(),
          new Date(booking.endDate).toLocaleDateString(),
          nights.toString(),
          booking.notes || "-"
        ];

        x = margin;
        rowData.forEach((cell, cellIndex) => {
          doc.text(cell.toString(), x + 3, currentY + 7);
          x += colWidths[cellIndex];
        });

        currentY += 10;
      });

      currentY += 15;

      // Summary section
      doc.setFillColor(...secondaryColor);
      doc.rect(margin, currentY, pageWidth - 2 * margin, 12, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(11);
      doc.setFont(undefined, 'bold');
      doc.text("MONTHLY SUMMARY", pageWidth / 2, currentY + 8, { align: 'center' });
      
      currentY += 15;

      // Summary boxes
      const summaryData = [
        { label: "Total Bookings", value: monthlyBookings.length, unit: "bookings" },
        { label: "Total Nights", value: totalDaysBooked, unit: "nights" },
        { label: "Occupancy Rate", value: occupancyRate.toFixed(1), unit: "%" },
        { label: "Average Stay", value: (totalDaysBooked / monthlyBookings.length).toFixed(1), unit: "nights" }
      ];

      const boxWidth = (pageWidth - 2 * margin - 15) / 4;
      
      summaryData.forEach((item, index) => {
        const boxX = margin + index * (boxWidth + 5);
        
        // Box background
        doc.setFillColor(...lightBlue);
        doc.rect(boxX, currentY, boxWidth, 25, 'F');
        
        // Border
        doc.setDrawColor(...primaryColor);
        doc.setLineWidth(0.3);
        doc.rect(boxX, currentY, boxWidth, 25, 'S');
        
        // Text
        doc.setTextColor(...textColor);
        doc.setFont(undefined, 'bold');
        doc.setFontSize(10);
        doc.text(item.value.toString(), boxX + boxWidth / 2, currentY + 12, { align: 'center' });
        
        doc.setFont(undefined, 'normal');
        doc.setFontSize(7);
        doc.text(item.unit, boxX + boxWidth / 2, currentY + 16, { align: 'center' });
        
        doc.setFontSize(6);
        doc.text(item.label, boxX + boxWidth / 2, currentY + 21, { align: 'center' });
      });

      // Save PDF
      const fileName = `NSVF_${villaName.replace(/ /g, "_")}_${monthName}_${selectedYear}_Report.pdf`;
      doc.save(fileName);
      
      console.log("PDF generated successfully:", fileName);

    } catch (err) {
      console.error("PDF generation error:", err);
      alert(`Failed to generate PDF: ${err.response?.data?.error || err.message}`);
    } finally {
      setPdfLoading(false);
    }
  };

  const monthOptions = Array.from({ length: 12 }, (_, i) => i + 1);
  const currentYear = new Date().getFullYear();
  const yearOptions = Array.from({ length: 11 }, (_, i) => currentYear - 5 + i);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-blue-800 text-lg font-semibold">Loading bookings...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-100">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-blue-900 to-indigo-800 text-white shadow-2xl">
        <div className="container mx-auto px-8 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
                Na Sewana Villa & Farm
              </h1>
              <p className="text-blue-200 text-sm mt-1">Luxury Stay Experience in Nature's Lap</p>
            </div>
            <div className="text-right">
              <p className="text-blue-200 text-sm">Booking Management System</p>
              <p className="text-blue-300 text-xs">{new Date().toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-8 py-8">
        {/* Back Button */}
        <div className="mb-8">
          <button
            onClick={() => navigate("/admin-page")}
            className="inline-flex items-center gap-2 px-6 py-3 bg-white text-blue-800 rounded-xl font-semibold shadow-lg hover:bg-blue-50 transition-all duration-300 border border-blue-200 hover:border-blue-300 hover:shadow-xl"
          >
            <span>←</span>
            Back to Admin Dashboard
          </button>
        </div>

        {/* Page Title */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Villa Booking Calendar
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Manage and monitor villa bookings with our advanced calendar system. 
            Generate detailed reports and analyze occupancy patterns.
          </p>
        </div>

        {/* Control Panel */}
        <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-2xl border border-blue-100 p-8 mb-12 transform hover:shadow-3xl transition-all duration-300">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Calendar Controls</h2>
              <p className="text-gray-600">Select your desired time period to view bookings</p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-6 items-center">
              <div className="flex items-center gap-3">
                <label className="font-semibold text-gray-700 text-lg whitespace-nowrap">Month:</label>
                <select
                  value={selectedMonth}
                  onChange={(e) => setSelectedMonth(Number(e.target.value))}
                  className="border-2 border-blue-300 rounded-xl px-6 py-3 focus:outline-none focus:ring-4 focus:ring-blue-200 focus:border-blue-500 text-lg font-medium bg-white shadow-lg transition-all duration-200 hover:shadow-xl"
                >
                  {monthOptions.map((m) => (
                    <option key={m} value={m}>
                      {new Date(0, m - 1).toLocaleString("default", { month: "long" })}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-3">
                <label className="font-semibold text-gray-700 text-lg whitespace-nowrap">Year:</label>
                <select
                  value={selectedYear}
                  onChange={(e) => setSelectedYear(Number(e.target.value))}
                  className="border-2 border-blue-300 rounded-xl px-6 py-3 focus:outline-none focus:ring-4 focus:ring-blue-200 focus:border-blue-500 text-lg font-medium bg-white shadow-lg transition-all duration-200 hover:shadow-xl"
                >
                  {yearOptions.map((year) => (
                    <option key={year} value={year}>
                      {year}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Current Selection Display */}
          <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200">
            <div className="flex items-center justify-center gap-4">
              <div className="text-center">
                <p className="text-sm text-gray-600">Currently Viewing</p>
                <p className="text-xl font-bold text-blue-800">
                  {new Date(selectedYear, selectedMonth - 1).toLocaleString("default", { month: "long" })} {selectedYear}
                </p>
              </div>
              <div className="h-8 w-px bg-blue-300"></div>
              <div className="text-center">
                <p className="text-sm text-gray-600">Total Bookings</p>
                <p className="text-xl font-bold text-green-600">
                  {bookings.filter(b => {
                    const start = normalizeDate(new Date(b.startDate));
                    const end = normalizeDate(new Date(b.endDate));
                    const selectedMonthStart = new Date(selectedYear, selectedMonth - 1, 1);
                    const selectedMonthEnd = new Date(selectedYear, selectedMonth, 0);
                    return start <= selectedMonthEnd && end >= selectedMonthStart;
                  }).length}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Villas Grid */}
        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">
          {villas.map((villa) => {
            const monthlyBookings = getMonthlyBookingsForVilla(villa);
            const bookingCount = monthlyBookings.length;

            return (
              <div
                key={villa}
                className="group bg-white/90 backdrop-blur-sm rounded-2xl shadow-2xl border border-blue-100 hover:border-blue-300 p-8 transform hover:-translate-y-2 transition-all duration-500 hover:shadow-3xl"
              >
                {/* Villa Header */}
                <div className="flex justify-between items-center mb-6 pb-4 border-b-2 border-blue-100">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800 group-hover:text-blue-700 transition-colors duration-300">
                      {villa}
                    </h2>
                    <p className="text-gray-500 text-sm mt-1">Monthly Booking Overview</p>
                  </div>
                  <span
                    className={`px-4 py-2 rounded-full text-sm font-semibold shadow-lg transition-all duration-300 ${
                      bookingCount > 0 
                        ? "bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-green-200" 
                        : "bg-gradient-to-r from-gray-400 to-gray-500 text-white shadow-gray-200"
                    }`}
                  >
                    {bookingCount} booking{bookingCount !== 1 ? "s" : ""}
                  </span>
                </div>

                {/* Calendar Container */}
                <div className="mb-8 transform group-hover:scale-105 transition-transform duration-500">
                  <Calendar
                    value={new Date(selectedYear, selectedMonth - 1)}
                    tileClassName={({ date, view }) => {
                      if (view === "month") {
                        if (isBooked(date, villa)) {
                          // Booked dates - Blue gradient
                          return "bg-gradient-to-br from-blue-500 to-blue-600 font-bold rounded-xl text-white border-2 border-blue-700 shadow-lg";
                        }
                        if (date.toDateString() === new Date().toDateString()) {
                          // Today - Indigo/Purple gradient (complements blue)
                          return "bg-gradient-to-br from-indigo-500 to-purple-600 text-white font-bold rounded-xl border-2 border-indigo-700 shadow-lg";
                        }
                        // Past dates - Light blue with muted text
                        const today = new Date();
                        today.setHours(0, 0, 0, 0);
                        if (date < today) {
                          return "bg-blue-50 text-blue-300 rounded-xl cursor-not-allowed";
                        }
                        // Future available dates - Clean white with blue hover
                        return "bg-white text-blue-900 rounded-xl hover:bg-blue-100 border border-transparent hover:border-blue-200";
                      }
                      return "";
                    }}
                    onClickDay={(date) => {
                      const bookingId = isBooked(date, villa);
                      const dateStr = date.toISOString().split("T")[0];
                      
                      // Prevent clicking on past dates
                      const today = new Date();
                      today.setHours(0, 0, 0, 0);
                      if (date < today) {
                        return;
                      }
                      
                      if (bookingId) {
                        navigate(`/admin/bookings/${bookingId}`);
                      } else {
                        navigate(`/admin/bookings/new?villa=${encodeURIComponent(villa)}&date=${dateStr}`);
                      }
                    }}
                    showNeighboringMonth={false}
                    className="rounded-2xl border-2 border-blue-200 shadow-inner bg-white/80 backdrop-blur-sm text-blue-900 font-medium"
                  />
                </div>

                {/* Action Button */}
                <button
                  onClick={() => downloadReportPDF(villa)}
                  disabled={bookingCount === 0 || pdfLoading}
                  className={`w-full px-6 py-4 rounded-xl shadow-2xl transition-all duration-500 font-semibold text-lg group relative overflow-hidden ${
                    bookingCount > 0 && !pdfLoading
                      ? "bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white hover:shadow-3xl transform hover:-translate-y-1"
                      : "bg-gradient-to-r from-gray-300 to-gray-400 text-gray-500 cursor-not-allowed"
                  }`}
                >
                  <span className="relative z-10 flex items-center justify-center gap-3">
                    {pdfLoading ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                        Generating Professional Report...
                      </>
                    ) : bookingCount > 0 ? (
                      <>
                        <span className="text-xl">📊</span>
                        Download Advanced Report
                      </>
                    ) : (
                      "No Bookings This Month"
                    )}
                  </span>
                  
                  {/* Animated background */}
                  {bookingCount > 0 && !pdfLoading && (
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                  )}
                </button>
                
                {/* Loading Indicator */}
                {pdfLoading && (
                  <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex items-center justify-center gap-3">
                      <div className="animate-pulse h-2 w-2 bg-blue-500 rounded-full"></div>
                      <div className="animate-pulse h-2 w-2 bg-blue-500 rounded-full animation-delay-200"></div>
                      <div className="animate-pulse h-2 w-2 bg-blue-500 rounded-full animation-delay-400"></div>
                      <span className="text-blue-700 text-sm font-medium">Generating professional report with analytics...</span>
                    </div>
                  </div>
                )}

                {/* Quick Stats */}
                {bookingCount > 0 && (
                  <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
                    <div className="bg-blue-50 rounded-lg p-2 text-center">
                      <div className="text-blue-700 font-semibold">{monthlyBookings.length}</div>
                      <div className="text-blue-600">Reservations</div>
                    </div>
                    <div className="bg-green-50 rounded-lg p-2 text-center">
                      <div className="text-green-700 font-semibold">
                        {monthlyBookings.reduce((sum, b) => sum + calculateTotalDays(b.startDate, b.endDate), 0)}
                      </div>
                      <div className="text-green-600">Total Nights</div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default BookingCalendar;