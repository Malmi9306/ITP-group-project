import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Nav = () => {
  const navigate = useNavigate();
  const userName = localStorage.getItem("userName");
  const userId = localStorage.getItem("userId");

  const handleLogout = () => {
    localStorage.removeItem("userId");
    localStorage.removeItem("userName");
    localStorage.removeItem("userEmail");
    navigate("/login");
  };

  return (
    <nav className="bg-green-600 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <ul className="flex space-x-6 text-white font-medium">
            <li>
              <Link
                to="/cropdetails"
                className="hover:text-green-200 transition"
              >
                Crop Management
              </Link>
            </li>
            <li>
              <Link
                to="/taskdetails"
                className="hover:text-green-200 transition"
              >
                Task Management
              </Link>
            </li>
            <li>
              <Link to="/storedetails" className="hover:text-green-200 transition">
                Stock Management
              </Link>
            </li>
            <li>
              <Link
                to="/salesreport"
                className="hover:text-green-200 transition"
              >
                Sales Report
              </Link>
            </li>
            
            
            <li>
              <Link to="/profile" className="hover:text-green-200 transition">
                Profile
              </Link>
            </li>
          </ul>

          <ul className="flex items-center space-x-4 text-white font-medium">
            {!userId && (
              <>

                <li>
                  <Link
                    to="/register"
                    className="hover:text-green-200 transition"
                  >
                    Sign Up
                  </Link>
                </li>
                <li>
                  <Link
                    to="/login"
                    className="hover:text-green-200 transition"
                  >
                    Sign In
                  </Link>
                </li>
              </>
            )}

            {userId && (
              <>
                <li className="italic">Welcome, {userName}</li>
                <li>
                  <button
                    onClick={handleLogout}
                    className="bg-white text-green-600 px-3 py-1 rounded-md font-semibold hover:bg-green-100 transition"
                  >
                    Logout
                  </button>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Nav;
