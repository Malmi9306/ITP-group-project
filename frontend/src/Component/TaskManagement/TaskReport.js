import React, { useState, useEffect } from 'react';
import axios from 'axios';
import jsPDF from 'jspdf';
import './TaskReport.css';

const TaskReport = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pdfLoading, setPdfLoading] = useState(false);
  const [dateRange, setDateRange] = useState({
    startDate: '',
    endDate: ''
  });
  const [filteredTasks, setFilteredTasks] = useState([]);
  const [reportGenerated, setReportGenerated] = useState(false);

  // Fetch all tasks on component mount
  useEffect(() => {
    fetchAllTasks();
  }, []);

  const fetchAllTasks = async () => {
    setLoading(true);
    try {
      const response = await axios.get('http://localhost:5000/tasks');
      setTasks(response.data.Task || []);
    } catch (error) {
      console.error('Error fetching tasks:', error);
      alert('Failed to load tasks. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const generateReport = () => {
    if (!dateRange.startDate || !dateRange.endDate) {
      alert('Please select both start and end dates');
      return;
    }

    const startDate = new Date(dateRange.startDate);
    startDate.setHours(0, 0, 0, 0);
    const endDate = new Date(dateRange.endDate);
    endDate.setHours(23, 59, 59, 999);

    if (startDate > endDate) {
      alert('Start date cannot be after end date');
      return;
    }

    // Filter tasks within the date range
    const filtered = tasks.filter(task => {
      const taskDate = new Date(task.dueDate);
      return taskDate >= startDate && taskDate <= endDate;
    });

    setFilteredTasks(filtered);
    setReportGenerated(true);
  };

  // ADVANCED PDF Report with Professional Header and Footer
  const downloadReportPDF = async () => {
    if (filteredTasks.length === 0) {
      alert('No tasks to generate report for');
      return;
    }

    setPdfLoading(true);
    try {
      // Create PDF
      const doc = new jsPDF();
      const pageWidth = doc.internal.pageSize.width;
      const pageHeight = doc.internal.pageSize.height;
      const margin = 15;
      
      // Colors - Green theme
      const primaryColor = [46, 125, 50];    // #2e7d32
      const secondaryColor = [76, 175, 80];  // #4caf50
      const accentColor = [27, 94, 32];     // #1b5e20
      const lightGreen = [232, 245, 233];   // #e8f5e8
      const textColor = [33, 37, 41];       // #212529

      let currentY = margin;

      // Function to add header
      const addHeader = () => {
        // Main header with background
        doc.setFillColor(...primaryColor);
        doc.rect(0, 0, pageWidth, 40, 'F');
        
        // Company name
        doc.setTextColor(255, 255, 255);
        doc.setFontSize(20);
        doc.setFont(undefined, 'bold');
        doc.text("Farm Management System", pageWidth / 2, 20, { align: 'center' });
        
        // Tagline
        doc.setFontSize(10);
        doc.setFont(undefined, 'normal');
        doc.text("Efficient Agricultural Task Management", pageWidth / 2, 28, { align: 'center' });
        
        // Report title
        doc.setTextColor(...textColor);
        doc.setFontSize(16);
        doc.setFont(undefined, 'bold');
        doc.text("Task Management Report", pageWidth / 2, 50, { align: 'center' });
        
        currentY = 65;
      };

      // Function to add footer
      const addFooter = (pageNumber) => {
        const footerY = pageHeight - 20;
        
        // Footer line
        doc.setDrawColor(...primaryColor);
        doc.setLineWidth(0.5);
        doc.line(margin, footerY - 5, pageWidth - margin, footerY - 5);
        
        // Footer text
        doc.setTextColor(...textColor);
        doc.setFontSize(8);
        doc.setFont(undefined, 'normal');
        doc.text("Farm Management System - Task Report", margin, footerY);
        doc.text(`Page ${pageNumber}`, pageWidth - margin, footerY, { align: 'right' });
        
        // Contact info
        doc.setFontSize(7);
        doc.setTextColor(100, 100, 100);
        doc.text("Generated on: " + new Date().toLocaleDateString(), pageWidth / 2, footerY + 5, { align: 'center' });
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
      doc.setFillColor(...lightGreen);
      doc.rect(margin, currentY, pageWidth - 2 * margin, 30, 'F');
      
      doc.setTextColor(...textColor);
      doc.setFontSize(10);
      
      const startDateStr = new Date(dateRange.startDate).toLocaleDateString();
      const endDateStr = new Date(dateRange.endDate).toLocaleDateString();

      // Report info
      doc.setFont(undefined, 'bold');
      doc.text("Report Period:", margin + 5, currentY + 8);
      doc.text("Generated On:", margin + 5, currentY + 16);
      doc.text("Total Tasks:", margin + 5, currentY + 24);
      
      doc.setFont(undefined, 'normal');
      doc.text(`${startDateStr} - ${endDateStr}`, margin + 35, currentY + 8);
      doc.text(new Date().toLocaleDateString(), margin + 35, currentY + 16);
      doc.text(filteredTasks.length.toString(), margin + 35, currentY + 24);

      // Task info
      const rightX = pageWidth / 2 + 20;
      doc.setFont(undefined, 'bold');
      doc.text("Completed:", rightX, currentY + 8);
      doc.text("Pending:", rightX, currentY + 16);
      doc.text("Completion Rate:", rightX, currentY + 24);
      
      const completedTasks = filteredTasks.filter(task => task.isCompleted).length;
      const pendingTasks = filteredTasks.length - completedTasks;
      const completionRate = ((completedTasks / filteredTasks.length) * 100).toFixed(1);
      
      doc.setFont(undefined, 'normal');
      doc.text(completedTasks.toString(), rightX + 30, currentY + 8);
      doc.text(pendingTasks.toString(), rightX + 30, currentY + 16);
      doc.text(`${completionRate}%`, rightX + 30, currentY + 24);

      currentY += 40;

      // Table headers
      const tableHeaders = ["No.", "Task Name", "Due Date", "Type", "Status"];
      const colWidths = [15, 60, 35, 35, pageWidth - margin * 2 - 15 - 60 - 35 - 35 - 10];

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

      filteredTasks.forEach((task, index) => {
        // Check if need new page
        if (currentY > pageHeight - 50) {
          addNewPage(2);
        }

        // Alternate row colors
        if (index % 2 === 0) {
          doc.setFillColor(...lightGreen);
          doc.rect(margin, currentY, pageWidth - 2 * margin, 10, 'F');
        }

        const rowData = [
          (index + 1).toString(),
          task.taskName || "N/A",
          new Date(task.dueDate).toLocaleDateString(),
          task.taskType || "N/A",
          task.isCompleted ? "Completed" : "Pending"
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
      doc.text("TASK SUMMARY", pageWidth / 2, currentY + 8, { align: 'center' });
      
      currentY += 15;

      // Summary boxes
      const summaryData = [
        { label: "Total Tasks", value: filteredTasks.length, unit: "tasks" },
        { label: "Completed", value: completedTasks, unit: "tasks" },
        { label: "Pending", value: pendingTasks, unit: "tasks" },
        { label: "Success Rate", value: completionRate, unit: "%" }
      ];

      const boxWidth = (pageWidth - 2 * margin - 15) / 4;
      
      summaryData.forEach((item, index) => {
        const boxX = margin + index * (boxWidth + 5);
        
        // Box background
        doc.setFillColor(...lightGreen);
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
      const fileName = `Farm_Task_Report_${dateRange.startDate}_to_${dateRange.endDate}.pdf`;
      doc.save(fileName);
      
      console.log("PDF generated successfully:", fileName);

    } catch (err) {
      console.error("PDF generation error:", err);
      alert(`Failed to generate PDF: ${err.message}`);
    } finally {
      setPdfLoading(false);
    }
  };

  // Calculate statistics
  const getStatistics = () => {
    if (filteredTasks.length === 0) return null;

    const completedTasks = filteredTasks.filter(task => task.isCompleted).length;
    const pendingTasks = filteredTasks.length - completedTasks;
    const completionRate = ((completedTasks / filteredTasks.length) * 100).toFixed(1);

    const taskTypes = {};
    filteredTasks.forEach(task => {
      taskTypes[task.taskType] = (taskTypes[task.taskType] || 0) + 1;
    });

    return {
      total: filteredTasks.length,
      completed: completedTasks,
      pending: pendingTasks,
      completionRate,
      taskTypes
    };
  };

  const stats = getStatistics();

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-green-600 mx-auto"></div>
          <p className="mt-4 text-green-800 text-lg font-semibold">Loading tasks...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-100">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-green-900 to-emerald-800 text-white shadow-2xl">
        <div className="container mx-auto px-8 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-green-200 bg-clip-text text-transparent">
                Farm Management System
              </h1>
              <p className="text-green-200 text-sm mt-1">Efficient Agricultural Task Management</p>
            </div>
            <div className="text-right">
              <p className="text-green-200 text-sm">Task Report Generator</p>
              <p className="text-green-300 text-xs">{new Date().toLocaleDateString('en-US', { 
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
        {/* Page Title */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Task Management Report
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Generate comprehensive reports for your agricultural tasks. 
            Analyze productivity and track completion rates.
          </p>
        </div>

        {/* Control Panel */}
        <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-2xl border border-green-100 p-8 mb-12 transform hover:shadow-3xl transition-all duration-300">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Report Controls</h2>
              <p className="text-gray-600">Select your desired date range to generate task reports</p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-6 items-center">
              <div className="flex items-center gap-3">
                <label className="font-semibold text-gray-700 text-lg whitespace-nowrap">Start Date:</label>
                <input
                  type="date"
                  value={dateRange.startDate}
                  onChange={(e) => setDateRange({ ...dateRange, startDate: e.target.value })}
                  className="border-2 border-green-300 rounded-xl px-6 py-3 focus:outline-none focus:ring-4 focus:ring-green-200 focus:border-green-500 text-lg font-medium bg-white shadow-lg transition-all duration-200 hover:shadow-xl"
                />
              </div>

              <div className="flex items-center gap-3">
                <label className="font-semibold text-gray-700 text-lg whitespace-nowrap">End Date:</label>
                <input
                  type="date"
                  value={dateRange.endDate}
                  onChange={(e) => setDateRange({ ...dateRange, endDate: e.target.value })}
                  className="border-2 border-green-300 rounded-xl px-6 py-3 focus:outline-none focus:ring-4 focus:ring-green-200 focus:border-green-500 text-lg font-medium bg-white shadow-lg transition-all duration-200 hover:shadow-xl"
                />
              </div>
            </div>
          </div>

          {/* Current Selection Display */}
          <div className="mt-6 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-200">
            <div className="flex items-center justify-center gap-4">
              <div className="text-center">
                <p className="text-sm text-gray-600">Selected Period</p>
                <p className="text-xl font-bold text-green-800">
                  {dateRange.startDate && dateRange.endDate 
                    ? `${new Date(dateRange.startDate).toLocaleDateString()} - ${new Date(dateRange.endDate).toLocaleDateString()}`
                    : 'No date range selected'
                  }
                </p>
              </div>
              <div className="h-8 w-px bg-green-300"></div>
              <div className="text-center">
                <p className="text-sm text-gray-600">Total Tasks</p>
                <p className="text-xl font-bold text-green-600">
                  {tasks.length}
                </p>
              </div>
            </div>
          </div>

          {/* Generate Report Button */}
          <div className="mt-6 flex justify-center">
            <button
              onClick={generateReport}
              disabled={!dateRange.startDate || !dateRange.endDate}
              className={`px-8 py-4 rounded-xl shadow-2xl transition-all duration-500 font-semibold text-lg ${
                dateRange.startDate && dateRange.endDate
                  ? "bg-gradient-to-r from-green-600 to-emerald-700 hover:from-green-700 hover:to-emerald-800 text-white hover:shadow-3xl transform hover:-translate-y-1"
                  : "bg-gradient-to-r from-gray-300 to-gray-400 text-gray-500 cursor-not-allowed"
              }`}
            >
              <span className="flex items-center justify-center gap-3">
            
                Generate Task Report
              </span>
            </button>
          </div>
        </div>

        {/* Report Results */}
        {reportGenerated && stats && (
          <div className="space-y-8">
            {/* Summary Cards */}
            <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6">
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-2xl border border-green-100 p-6 transform hover:-translate-y-2 transition-all duration-500 hover:shadow-3xl">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm font-medium">Total Tasks</p>
                    <p className="text-3xl font-bold text-gray-800">{stats.total}</p>
                  </div>
                  <div className="p-3 bg-blue-100 rounded-full">
                  
                  </div>
                </div>
              </div>

              <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-2xl border border-green-100 p-6 transform hover:-translate-y-2 transition-all duration-500 hover:shadow-3xl">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm font-medium">Completed</p>
                    <p className="text-3xl font-bold text-green-600">{stats.completed}</p>
                  </div>
                  <div className="p-3 bg-green-100 rounded-full">
                   
                  </div>
                </div>
              </div>

              <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-2xl border border-green-100 p-6 transform hover:-translate-y-2 transition-all duration-500 hover:shadow-3xl">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm font-medium">Pending</p>
                    <p className="text-3xl font-bold text-orange-600">{stats.pending}</p>
                  </div>
                  <div className="p-3 bg-orange-100 rounded-full">
                   
                  </div>
                </div>
              </div>

              <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-2xl border border-green-100 p-6 transform hover:-translate-y-2 transition-all duration-500 hover:shadow-3xl">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm font-medium">Success Rate</p>
                    <p className="text-3xl font-bold text-blue-600">{stats.completionRate}%</p>
                  </div>
                  <div className="p-3 bg-blue-100 rounded-full">
                  
                  </div>
                </div>
              </div>
            </div>

            {/* Task Types Breakdown */}
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-2xl border border-green-100 p-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Task Types Breakdown</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {Object.entries(stats.taskTypes).map(([type, count]) => (
                  <div key={type} className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border border-green-200 text-center hover:shadow-lg transition-all duration-300">
                    <h4 className="font-semibold text-gray-800 mb-2">{type}</h4>
                    <p className="text-2xl font-bold text-green-600">{count}</p>
                    <p className="text-sm text-gray-600">tasks</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Detailed Task List */}
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-2xl border border-green-100 p-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Detailed Task List</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gradient-to-r from-green-600 to-emerald-600 text-white">
                      <th className="px-6 py-4 text-left font-semibold">Task Name</th>
                      <th className="px-6 py-4 text-left font-semibold">Due Date</th>
                      <th className="px-6 py-4 text-left font-semibold">Expected Completion</th>
                      <th className="px-6 py-4 text-left font-semibold">Task Type</th>
                      <th className="px-6 py-4 text-left font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredTasks.map((task, index) => (
                      <tr key={index} className={`border-b border-gray-200 hover:bg-gray-50 transition-colors duration-200 ${
                        task.isCompleted ? 'bg-green-50' : 'bg-orange-50'
                      }`}>
                        <td className="px-6 py-4 font-medium text-gray-800">{task.taskName}</td>
                        <td className="px-6 py-4 text-gray-600">{new Date(task.dueDate).toLocaleDateString()}</td>
                        <td className="px-6 py-4 text-gray-600">{new Date(task.expectedCompletionDate).toLocaleDateString()}</td>
                        <td className="px-6 py-4 text-gray-600">{task.taskType}</td>
                        <td className="px-6 py-4">
                          <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                            task.isCompleted 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-orange-100 text-orange-800'
                          }`}>
                            {task.isCompleted ? ' Completed' : ' Pending'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Download Report Button */}
            <div className="flex justify-center">
              <button
                onClick={downloadReportPDF}
                disabled={pdfLoading}
                className={`px-8 py-4 rounded-xl shadow-2xl transition-all duration-500 font-semibold text-lg group relative overflow-hidden ${
                  !pdfLoading
                    ? "bg-gradient-to-r from-green-600 to-emerald-700 hover:from-green-700 hover:to-emerald-800 text-white hover:shadow-3xl transform hover:-translate-y-1"
                    : "bg-gradient-to-r from-gray-300 to-gray-400 text-gray-500 cursor-not-allowed"
                }`}
              >
                <span className="relative z-10 flex items-center justify-center gap-3">
                  {pdfLoading ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      Generating Professional Report...
                    </>
                  ) : (
                    <>
                      
                      Download Report
                    </>
                  )}
                </span>
                
                {/* Animated background */}
                {!pdfLoading && (
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                )}
              </button>
            </div>
            
            {/* Loading Indicator */}
            {pdfLoading && (
              <div className="mt-4 p-3 bg-green-50 rounded-lg border border-green-200">
                <div className="flex items-center justify-center gap-3">
                  <div className="animate-pulse h-2 w-2 bg-green-500 rounded-full"></div>
                  <div className="animate-pulse h-2 w-2 bg-green-500 rounded-full animation-delay-200"></div>
                  <div className="animate-pulse h-2 w-2 bg-green-500 rounded-full animation-delay-400"></div>
                  <span className="text-green-700 text-sm font-medium">Generating professional report with analytics...</span>
                </div>
              </div>
            )}
          </div>
        )}

        {/* No Tasks Message */}
        {reportGenerated && filteredTasks.length === 0 && (
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-2xl border border-green-100 p-12 text-center">
            
            <h3 className="text-2xl font-bold text-gray-800 mb-2">No Tasks Found</h3>
            <p className="text-gray-600 mb-6">No tasks were found for the selected date range.</p>
            <button
              onClick={() => setReportGenerated(false)}
              className="px-6 py-3 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition"
            >
              Try Different Date Range
            </button>
          </div>
        )}

        {/* Footer */}
        <div className="mt-16 text-center">
          <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg border border-green-100 p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Farm Management System</h3>
            <p className="text-gray-600 text-sm">Efficient Task Management • Agricultural Excellence • Productivity Analytics</p>
            <div className="flex justify-center gap-6 mt-4 text-green-600 text-sm">
              <span>Agricultural Tasks</span>
              <span> Analytics & Reports</span>
              <span>Efficient Management</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskReport;