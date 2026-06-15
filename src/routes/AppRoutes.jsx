import { Routes, Route, Navigate } from "react-router-dom";

import Login from "../pages/auth/Login";

// Layouts
import AdminLayout from "../layouts/AdminLayout";
import EmployeeLayout from "../layouts/EmployeeLayout";
import AuthLayout from "../layouts/AuthLayout";

// Guards
import ProtectedRoute from "../components/common/ProtectedRoute";
import RoleBasedRoute from "../components/common/RoleBasedRoute";

// Admin Pages
import AdminDashboard from "../pages/admin/Dashboard";
import Employees from "../pages/admin/Employees";
import EmployeeDetails from "../pages/admin/EmployeeDetails";
import Attendance from "../pages/admin/Attendance";
import LeaveManagement from "../pages/admin/LeaveManagement";
import Submissions from "../pages/admin/Submissions";
import Payroll from "../pages/admin/Payroll";
import Analytics from "../pages/admin/Analytics";
import AdminProfile from "../pages/admin/Profile";

// Employee Pages
import EmployeeDashboard from "../pages/employee/Dashboard";
import EmployeeAttendance from "../pages/employee/Attendance";
import Breaks from "../pages/employee/Breaks";
import ApplyLeave from "../pages/employee/ApplyLeave";
import MyLeaves from "../pages/employee/MyLeaves";
import MySubmissions from "../pages/employee/MySubmissions";
import EmployeePayroll from "../pages/employee/Payroll";
import EmployeeProfile from "../pages/employee/Profile";

// Auth
import ForgotPassword from "../pages/auth/ForgotPassword";
import ResetPassword from "../pages/auth/ResetPassword";

const AppRoutes = () => {
  return (
    <Routes>

      {/* Redirect */}
      <Route path="/" element={<Navigate to="/login" replace />} />

      {/* AUTH */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />
      </Route>

      {/* ADMIN */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <RoleBasedRoute allowedRoles={["Admin"]}>
              <AdminLayout />
            </RoleBasedRoute>
          </ProtectedRoute>
        }
      >
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="employees" element={<Employees />} />
        <Route path="employees/:employeeId" element={<EmployeeDetails />} />
        <Route path="attendance" element={<Attendance />} />
        <Route path="leave-management" element={<LeaveManagement />} />
        <Route path="submissions" element={<Submissions />} />
        <Route path="payroll" element={<Payroll />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="profile" element={<AdminProfile />} />
      </Route>

      {/* EMPLOYEE */}
      <Route
        path="/employee"
        element={
          <ProtectedRoute>
            <RoleBasedRoute allowedRoles={["Employee"]}>
              <EmployeeLayout />
            </RoleBasedRoute>
          </ProtectedRoute>
        } 
      >
        <Route path="dashboard" element={<EmployeeDashboard />} />
        <Route path="attendance" element={<EmployeeAttendance />} />
        <Route path="breaks" element={<Breaks />} />
        <Route path="apply-leave" element={<ApplyLeave />} />
        <Route path="my-leaves" element={<MyLeaves />} />
        <Route path="my-submissions" element={<MySubmissions />} />
        <Route path="payroll" element={<EmployeePayroll />} />
        <Route path="profile" element={<EmployeeProfile />} />
      </Route>

      {/* 404 */}
      <Route
        path="*"
        element={
          <h1 style={{ textAlign: "center", marginTop: "100px" }}>
            404 | Page Not Found
          </h1>
        }
      />

    </Routes>
  );
};

export default AppRoutes;