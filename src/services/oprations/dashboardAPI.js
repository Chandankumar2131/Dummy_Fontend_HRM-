import { toast } from "react-hot-toast";

import { apiConnector } from "../apiConnector";
import { dashboardEndpoints } from "../apis";

import {setEmployeeDashboard, setLoading,} from "../../redux/slices/dashboardSlice";


const {
  ADMIN_DASHBOARD_API,
  LIVE_EMPLOYEES_API,
  TODAY_ATTENDANCE_API,
  EMPLOYEES_ON_BREAK_API,
  LATE_EMPLOYEES_API,
  GET_EMPLOYEE_DASHBOARD_API,
  EMPLOYEE_TIMELINE_API,
  DEPARTMENT_ANALYTICS_API,
} = dashboardEndpoints;

// ==========================================
// GET ADMIN DASHBOARD
// ==========================================

export const getAdminDashboard = async () => {
  const toastId = toast.loading("Loading Dashboard...");

  let result = null;

  try {
    const response = await apiConnector(
      "GET",
      ADMIN_DASHBOARD_API
    );

    if (!response.data.success) {
      throw new Error(response.data.message);
    }

    result = response.data.data;
  } catch (error) {
    console.log("GET ADMIN DASHBOARD API ERROR:", error);

    toast.error(
      error?.response?.data?.message ||
        "Unable to Load Dashboard"
    );
  }

  toast.dismiss(toastId);

  return result;
};

// ==========================================
// GET LIVE EMPLOYEES
// ==========================================

export const getLiveEmployees = async () => {
  const toastId = toast.loading("Loading...");

  let result = [];

  try {
    const response = await apiConnector(
      "GET",
      LIVE_EMPLOYEES_API
    );

    if (!response.data.success) {
      throw new Error(response.data.message);
    }

    result = response.data.data;
  } catch (error) {
    console.log("GET LIVE EMPLOYEES API ERROR:", error);

    toast.error(
      error?.response?.data?.message ||
        "Unable to Fetch Employees"
    );
  }

  toast.dismiss(toastId);

  return result;
};

// ==========================================
// GET TODAY ATTENDANCE
// ==========================================

export const getTodayAttendance = async () => {
  const toastId = toast.loading("Loading...");

  let result = [];

  try {
    const response = await apiConnector(
      "GET",
      TODAY_ATTENDANCE_API
    );

    if (!response.data.success) {
      throw new Error(response.data.message);
    }

    result = response.data.data;
  } catch (error) {
    console.log("GET TODAY ATTENDANCE API ERROR:", error);

    toast.error(
      error?.response?.data?.message ||
        "Unable to Fetch Attendance"
    );
  }

  toast.dismiss(toastId);

  return result;
};

// ==========================================
// GET EMPLOYEES ON BREAK
// ==========================================

export const getEmployeesOnBreak = async () => {
  const toastId = toast.loading("Loading...");

  let result = [];

  try {
    const response = await apiConnector(
      "GET",
      EMPLOYEES_ON_BREAK_API
    );

    if (!response.data.success) {
      throw new Error(response.data.message);
    }

    result = response.data.data;
  } catch (error) {
    console.log("GET EMPLOYEES ON BREAK API ERROR:", error);

    toast.error(
      error?.response?.data?.message ||
        "Unable to Fetch Break Data"
    );
  }

  toast.dismiss(toastId);

  return result;
};

// ==========================================
// GET LATE EMPLOYEES
// ==========================================

export const getLateEmployees = async () => {
  const toastId = toast.loading("Loading...");

  let result = [];

  try {
    const response = await apiConnector(
      "GET",
      LATE_EMPLOYEES_API
    );

    if (!response.data.success) {
      throw new Error(response.data.message);
    }

    result = response.data.data;
  } catch (error) {
    console.log("GET LATE EMPLOYEES API ERROR:", error);

    toast.error(
      error?.response?.data?.message ||
        "Unable to Fetch Late Employees"
    );
  }

  toast.dismiss(toastId);

  return result;
};

// ==========================================
// GET EMPLOYEE DASHBOARD
// ==========================================

export const getEmployeeDashboard = () => {
  return async (dispatch) => {
    const toastId = toast.loading("Loading Dashboard...");

    dispatch(setLoading(true));

    try {
      const response = await apiConnector(
        "GET",
        GET_EMPLOYEE_DASHBOARD_API
      );

      if (!response.data.success) {
        throw new Error(response.data.message);
      }

      dispatch(
        setEmployeeDashboard(response.data.data)
      );
    } catch (error) {
      console.log(
        "GET EMPLOYEE DASHBOARD API ERROR:",
        error
      );

      toast.error(
        error?.response?.data?.message ||
        "Unable to Fetch Employee Dashboard"
      );
    }

    dispatch(setLoading(false));

    toast.dismiss(toastId);
  };
};
// ==========================================
// GET EMPLOYEE TIMELINE
// ==========================================

export const getEmployeeTimeline = async (
  employeeId
) => {
  const toastId = toast.loading("Loading...");

  let result = [];

  try {
    const response = await apiConnector(
      "GET",
      `${EMPLOYEE_TIMELINE_API}/${employeeId}/timeline`
    );

    if (!response.data.success) {
      throw new Error(response.data.message);
    }

    result = response.data.data;
  } catch (error) {
    console.log(
      "GET EMPLOYEE TIMELINE API ERROR:",
      error
    );

    toast.error(
      error?.response?.data?.message ||
        "Unable to Fetch Timeline"
    );
  }

  toast.dismiss(toastId);

  return result;
};

// ==========================================
// GET DEPARTMENT ANALYTICS
// ==========================================

export const getDepartmentAnalytics = async () => {
  const toastId = toast.loading("Loading...");

  let result = [];

  try {
    const response = await apiConnector(
      "GET",
      DEPARTMENT_ANALYTICS_API
    );

    if (!response.data.success) {
      throw new Error(response.data.message);
    }

    result = response.data.data;
  } catch (error) {
    console.log(
      "GET DEPARTMENT ANALYTICS API ERROR:",
      error
    );

    toast.error(
      error?.response?.data?.message ||
        "Unable to Fetch Analytics"
    );
  }

  toast.dismiss(toastId);

  return result;
};