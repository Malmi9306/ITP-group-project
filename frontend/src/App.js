import React from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
//import { Toaster } from "react-hot-toast";


// Contexts
import { AdminAuthProvider, useAdminAuth } from "./Component/Admin/AuthContext";
import { AuthProvider as UserAuthProvider, useAuth as useUserAuth } from "./Component/user/AuthContext";

// User Components
import Crops from "./Component/CropManagement/Crops";
import AddCrop from "./Component/CropManagement/AddCrop";
import UpdateCrop from "./Component/CropManagement/UpdateCrop";
import TaskCalendar from "./Component/TaskManagement/TaskCalendar";
import AddTask from "./Component/TaskManagement/AddTask";
import TaskDayDetails from "./Component/TaskManagement/TaskDayDetails";
import TaskReport from "./Component/TaskManagement/TaskReport";
import TasksSummaryPage from "./Component/TaskManagement/TaskSummeryPage";

import Fertilizers from "./Component/FertilizerManagement/Fertilizer";
import AddFertilizer from "./Component/FertilizerManagement/AddFertilizer";
import WeatherDashboard from "./Component/weather/weather";
import Login from "./Component/user/userLogin";
import UserRegister from "./Component/user/userReg";
import VillaHomePage from "./Component/VillaHomePage/VillaHomePage";
import VillasPage from "./Component/VillaManagement/VillasPage";

import BookingCalendar from "./Component/BookingCalendar/BookingCalendar";
import AddBookingForm from "./Component/BookingCalendar/AddBookingForm";
import EditBookingForm from "./Component/BookingCalendar/EditBookingForm";
import ViewBookingDetails from "./Component/BookingCalendar/ViewBookingDetails";

import VillaEdit from "./Component/VillaManagement/VillaEdit";
import VillaDetails from "./Component/VillaHomePage/VillaDetails";
import ActivitiesPage from "./Component/VillaActivity/ActivityPage";
import NewActivityPage from "./Component/VillaActivity/NewActivityPage";
import ActivityList from "./Component/VillaActivity/ActivityList";
import ActivityDetailPage from "./Component/VillaActivity/ActivityDetailPage";
import EditActivityPage from "./Component/VillaActivity/EditActivityPage";
import UserActivityDetailPage from "./Component/VillaActivity/UserActivityDetailPage";
import UserActivityList from "./Component/VillaActivity/UserActivityList";

import Addfeedback from "./Component/Feedback/Addfeedback";
import FeedbackPage from "./Component/Feedback/FeedbackPage";
import UpdateFeedbackPage from "./Component/Feedback/UpdateFeedback";


import Layout from "./Component/Layout";
import CropAdvisor from "./Component/ChatBot/CropAdvisor";

import SalaryTablePage from "./Component/Salary/SalaryTablePage";
import MonthCalendar from "./Component/Salary/MonthCalendar";

import AttendanceTablePage from "./Component/Attendance/AttendanceTablePage";
import CalendarPage from "./Component/Attendance/CalendarPage";
import AttendanceReportPage from "./Component/Attendance/AttendanceReportPage";

import EmployeePage from "./Component/Employee/EmployeePage";


import SalesCalender from "./Component/SalesReport/SalesCalender";
import SalesTablePage from "./Component/SalesReport/SalesTablePage";
import InvoicePage from "./Component/SalesReport/InvoicePage";


import StoreDetails from "./Component/FarmStore/StoreDetails";
import UpdateStore from "./Component/FarmStore/UpdateStore";
import AddStock from "./Component/FarmStore/AddStock";
import AddStore from "./Component/FarmStore/Addstore";
import TestTailwind from "./Component/FarmStore/TestTailwind";


// Admin Components
import AdminPage from "./Component/Admin/AdminPage";
import Nav from "./Component/Nav/Nav";

function App() {
  return (
    <UserAuthProvider>
      <AdminAuthProvider>
        <AppRoutes />
      </AdminAuthProvider>
    </UserAuthProvider>
  );
}

function AppRoutes() {
  const { userId } = useUserAuth();
  const { adminId } = useAdminAuth();
  const location = useLocation();

  // Hide Nav for login/register/admin-login pages
  // const hideNav = ["/login", "/register", "/admin-login", "/admin-page", "/villa-home", "/admin/villas", "/admin/booking-calendar", "/admin/bookings/new", "/admin/bookings/:id"].includes(location.pathname);

  const hideNav =
  location.pathname === "/login" ||
  location.pathname === "/register" ||
  location.pathname === "/admin-login" ||
  location.pathname === "/admin-page" ||
  location.pathname === "/villa-home" ||
  location.pathname === "/admin/activities" ||
  location.pathname === "/salary/:year/:month" ||
  location.pathname === "/attendancedetails" ||
  location.pathname === "/attendance/:date" ||
  location.pathname === "/attendance-report/:date" ||
  location.pathname.startsWith("/admin/activities") ||
  location.pathname.startsWith("/villa") ||
  location.pathname.startsWith("/admin/villas") ||
  location.pathname.startsWith("/admin/booking-calendar") ||
  location.pathname.startsWith("/admin/bookings") ||
  location.pathname.startsWith("/admin/employees") ||
  location.pathname.startsWith("/salarydetails") ||
  location.pathname.startsWith("/attendance") ||
  location.pathname.startsWith("/salary");




  return (
    <>
      {!hideNav && userId && <Nav />}

      <div style={{ paddingTop: "1rem" }}>
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<UserRegister />} />

          {/* Protected User Routes */}
          {userId && (
            <>
              <Route element={<Layout />}></Route>
              <Route path="/" element={<WeatherDashboard userId={userId} />} />
              <Route path="/cropdetails" element={<Crops />} />
              <Route path="/addcrop" element={<AddCrop />} />
              <Route path="/cropadvisor" element={<CropAdvisor />} />
              <Route path="/updatecrop/:id" element={<UpdateCrop />} />

              <Route path="/taskdetails" element={<TaskCalendar />} />
              <Route path="/add-task/:date" element={<AddTask />} />
              <Route path="/task-day/:date" element={<TaskDayDetails />} />
              <Route path="/task-summary/:date" element={<TasksSummaryPage />} />
              <Route path="/task-report" element={<TaskReport />} />

              <Route path="/fertilizerdetails" element={<Fertilizers />} />
              <Route path="/addfertilizer" element={<AddFertilizer />} />

              <Route path="/addstore" element={<AddStore />} />
              <Route path="/addstock" element={<AddStock />} />
              <Route path="/addstock/:id" element={<AddStock />} />
              <Route path="/test-tailwind" element={<TestTailwind />} />
              <Route path="/storedetails" element={<StoreDetails/>} />
              <Route path="/storedetails/:id" element={<AddStock />} />
              
              <Route path="/invoice/:year/:month" element={<InvoicePage />} />
              <Route path="/sales/:year/:month" element={<SalesTablePage />} />
              <Route path="/salesreport" element={<SalesCalender />} />

              <Route path="/villa-home" element={<VillaHomePage />} />
              <Route path="/villa/:name" element={<VillaDetails />} />
              <Route path="/villa-activities/:id" element={<UserActivityDetailPage />} />
              <Route path="/villa-activities" element={<UserActivityList />} />
              <Route path="/villa-addfeedback" element={<Addfeedback />} />
              <Route path="/villa-feedbackpage" element={<FeedbackPage />} />
              <Route path="/villa-feedback/edit/:id" element={<UpdateFeedbackPage />} />
            </>
          )}

          {/* Protected Admin Routes */}
          {adminId && (
            <>
            <Route path="/admin-page" element={<AdminPage />} />
            <Route path="/admin/villas" element={<VillasPage />} />
            <Route path="/admin/booking-calendar" element={<BookingCalendar />} />
            <Route path="/admin/bookings/new" element={<AddBookingForm />} />
            <Route path="/admin/bookings/:id" element={<EditBookingForm />} />
            <Route path="/admin/bookings/view/:id" element={<ViewBookingDetails />} />
            <Route path="/admin/villas/edit/:id" element={<VillaEdit />} />
            <Route path="/admin/activities" element={<ActivitiesPage />} />
            <Route path="/admin/activities/new" element={<NewActivityPage />} />
            <Route path="/admin/activitiesList" element={<ActivityList />} />
            <Route path="/admin/activities/:id" element={<ActivityDetailPage />} />
            <Route path="/admin/activities/:id/edit" element={<EditActivityPage />} />
            <Route path="/admin/employees" element={<EmployeePage />} />
            <Route path="/salarydetails" element={<MonthCalendar />} />
            <Route path="/salary/:year/:month" element={<SalaryTablePage />} />
            <Route path="/attendancedetails" element={<CalendarPage />} />
            <Route path="/attendance/:date" element={<AttendanceTablePage />} />
            <Route path="/attendance-report/:date" element={<AttendanceReportPage />} />


            </>
            )}

          {/* Redirect unknown paths */}
          <Route
            path="*"
            element={
              userId ? (
                <Navigate to="/" replace />
              ) : adminId ? (
                <Navigate to="/admin-page" replace />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
        </Routes>
      </div>
    </>
  );
}

export default App;

