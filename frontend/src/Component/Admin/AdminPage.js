import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBell,
  faHome,
  faMoneyBill,
  faBoxes,
  faUsers,
  faCalendarCheck,
  faCalendarAlt,
  faSignOutAlt,
} from "@fortawesome/free-solid-svg-icons";

const AdminDashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear session or auth data (optional)
    localStorage.removeItem("adminToken");
    // Navigate to login page
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex bg-[#f9f9ff] font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-[#0a2540] text-white p-6 flex flex-col justify-between">
        {/* Navigation */}
        <div>
          <h2 className="text-2xl font-bold text-[#facc15] mb-6">Admin Menu</h2>
          <ul className="space-y-4 text-white/90">
            <li className="hover:text-[#facc15]">
              <Link to="/admin/villas" className="flex items-center">
                <FontAwesomeIcon icon={faHome} className="mr-2" /> Villa Management
              </Link>
            </li>
            <li className="hover:text-[#facc15]">
              <Link to="/admin/booking-calendar" className="flex items-center">
                <FontAwesomeIcon icon={faCalendarAlt} className="mr-2" /> Booking Calendar
              </Link>
            </li>
            <li className="hover:text-[#facc15] flex items-center">
              <Link to="/salarydetails" className="flex items-center">
              <FontAwesomeIcon icon={faMoneyBill} className="mr-2" /> Salary Management
              </Link>
            </li>
            <li className="hover:text-[#facc15] flex items-center">
              <Link to="/attendancedetails" className="flex items-center">
              <FontAwesomeIcon icon={faBoxes} className="mr-2" /> Attendance
              </Link>
            </li>
            <li className="hover:text-[#facc15] ">
              <Link to="/admin/activities" className="flex items-center">
              <FontAwesomeIcon icon={faCalendarCheck} className="mr-2" /> Villa Activity
              </Link>
            </li>
             <li className="hover:text-[#facc15] flex items-center">
              <Link to="/admin/employees" className="flex items-center">
              <FontAwesomeIcon icon={faUsers} className="mr-2" /> Employee Management
              </Link>
            </li>
            <li className="hover:text-[#facc15] flex items-center">
              <FontAwesomeIcon icon={faUsers} className="mr-2" /> User
            </li>
          </ul>
        </div>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="mt-10 flex items-center justify-center gap-2 bg-[#facc15] hover:bg-yellow-400 text-[#0a2540] font-bold py-2 px-4 rounded transition duration-200"
        >
          <FontAwesomeIcon icon={faSignOutAlt} />
          Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-10">
        <h1 className="text-3xl font-bold text-[#0a2540] mb-6">Welcome Admin Page</h1>

        {/* Notification */}
        <div className="bg-yellow-100 border border-yellow-400 text-yellow-800 px-6 py-4 rounded-md mb-8 flex items-start gap-3 shadow-sm">
          <FontAwesomeIcon icon={faBell} className="text-yellow-500 mt-1" />
          <p>No more rooms left for the next two weeks. Good job!</p>
        </div>

        {/* Booking & Popular Rooms */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
          <div className="bg-white shadow-lg rounded-xl p-6 text-center border-l-4 border-[#facc15]">
            <h3 className="text-xl font-semibold text-[#0a2540] mb-2">Total Bookings</h3>
            <p className="text-3xl font-bold text-[#e3b341]">100</p>
          </div>

          <div className="md:col-span-2 bg-white shadow-lg rounded-xl p-6 border">
            <h3 className="text-xl font-semibold text-[#0a2540] mb-4">Popular Rooms</h3>
            <table className="w-full text-left text-[#333]">
              <thead>
                <tr className="border-b">
                  <th className="py-2">Room</th>
                  <th className="py-2">Income</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="py-2">Family Bungalow</td>
                  <td className="py-2">Rs. 120,000</td>
                </tr>
                <tr className="border-b">
                  <td className="py-2">Premium Chalet</td>
                  <td className="py-2">Rs. 98,000</td>
                </tr>
                <tr>
                  <td className="py-2">Deluxe Chalet</td>
                  <td className="py-2">Rs. 75,000</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Comments */}
        <div className="bg-white shadow-lg rounded-xl p-6 border">
          <h3 className="text-xl font-semibold text-[#0a2540] mb-4">Latest Comments</h3>
          <ul className="space-y-3 text-[#333]">
            <li>✅ “The villa was peaceful and clean.” – User123</li>
            <li>✅ “Great experience, 5 stars!” – Guest_456</li>
            <li>✅ “Loved the food and staff friendliness.” – TravelerX</li>
          </ul>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
