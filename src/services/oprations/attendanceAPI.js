import { toast } from "react-hot-toast";

import { apiConnector } from "../apiConnector";
import { attendanceEndpoints } from "../apis";

import {
  setAttendance,
  setAttendanceLoading,
} from "../../redux/slices/attendanceSlice";

const {
  CHECKIN_API,
  CHECKOUT_API,
  GET_MY_ATTENDANCE_API,
  GET_MONTHLY_ATTENDANCE_API,
  GET_ATTENDANCE_SUMMARY_API,
  GET_ALL_ATTENDANCE_API,
  GET_EMPLOYEE_ATTENDANCE_API,
} = attendanceEndpoints;

// ======================================================
// CHECK IN
// ======================================================

export function checkIn() {
  return async (dispatch) => {
    const toastId = toast.loading("Checking In...");

    dispatch(setAttendanceLoading(true));

    try {
      const response = await apiConnector(
        "POST",
        CHECKIN_API,
        null
      );

      if (!response.data.success) {
        throw new Error(response.data.message);
      }

      toast.success(response.data.message);

      return response;
    } catch (error) {
      console.log(error);

      toast.error(
        error?.response?.data?.message ||
          "Check In Failed"
      );
    }

    dispatch(setAttendanceLoading(false));

    toast.dismiss(toastId);
  };
}

// ======================================================
// CHECK OUT
// ======================================================

export function checkOut() {
  return async (dispatch) => {
    const toastId = toast.loading("Checking Out...");

    dispatch(setAttendanceLoading(true));

    try {
      const response = await apiConnector(
        "POST",
        CHECKOUT_API,
        null
      );

      if (!response.data.success) {
        throw new Error(response.data.message);
      }

      toast.success(response.data.message);

      return response;
    } catch (error) {
      console.log(error);

      toast.error(
        error?.response?.data?.message ||
          "Check Out Failed"
      );
    }

    dispatch(setAttendanceLoading(false));

    toast.dismiss(toastId);
  };
}

// ======================================================
// GET MY ATTENDANCE
// ======================================================

export function getMyAttendance() {
  return async (dispatch) => {
    dispatch(setAttendanceLoading(true));

    try {
      const response = await apiConnector(
        "GET",
        GET_MY_ATTENDANCE_API
      );

      if (!response.data.success) {
        throw new Error(response.data.message);
      }

      dispatch(
        setAttendance(response.data.data)
      );

      return response.data.data;
    } catch (error) {
      console.log(error);

      toast.error(
        error?.response?.data?.message ||
          "Unable to fetch attendance"
      );
    }

    dispatch(setAttendanceLoading(false));
  };
}

// ======================================================
// GET MONTHLY ATTENDANCE
// month = 6
// year = 2026
// ======================================================

export function getMonthlyAttendance(
  month,
  year
) {
  return async (dispatch) => {
    dispatch(setAttendanceLoading(true));

    try {
      const response =
        await apiConnector(
          "GET",
          `${GET_MONTHLY_ATTENDANCE_API}?month=${month}&year=${year}`
        );

      if (!response.data.success) {
        throw new Error(response.data.message);
      }

      dispatch(
        setAttendance(response.data.data)
      );

      return response.data.data;
    } catch (error) {
      console.log(error);

      toast.error(
        error?.response?.data?.message ||
          "Unable to fetch monthly attendance"
      );
    }

    dispatch(setAttendanceLoading(false));
  };
}

// ======================================================
// GET ATTENDANCE SUMMARY
// ======================================================

export function getAttendanceSummary() {
  return async () => {
    try {
      const response =
        await apiConnector(
          "GET",
          GET_ATTENDANCE_SUMMARY_API
        );

      if (!response.data.success) {
        throw new Error(response.data.message);
      }

      return response.data.data;
    } catch (error) {
      console.log(error);

      toast.error(
        error?.response?.data?.message ||
          "Unable to fetch summary"
      );
    }
  };
}

// ======================================================
// ADMIN - GET ALL ATTENDANCE
// ======================================================

export function getAllAttendance() {
  return async (dispatch) => {
    dispatch(setAttendanceLoading(true));

    try {
      const response =
        await apiConnector(
          "GET",
          GET_ALL_ATTENDANCE_API
        );

      if (!response.data.success) {
        throw new Error(response.data.message);
      }

      dispatch(
        setAttendance(response.data.data)
      );

      return response.data.data;
    } catch (error) {
      console.log(error);

      toast.error(
        error?.response?.data?.message ||
          "Unable to fetch attendance"
      );
    }

    dispatch(setAttendanceLoading(false));
  };
}

// ======================================================
// ADMIN - GET EMPLOYEE ATTENDANCE
// ======================================================

export function getEmployeeAttendance(
  employeeId
) {
  return async (dispatch) => {
    dispatch(setAttendanceLoading(true));

    try {
      const response =
        await apiConnector(
          "GET",
          `${GET_EMPLOYEE_ATTENDANCE_API}/${employeeId}`
        );

      if (!response.data.success) {
        throw new Error(response.data.message);
      }

      dispatch(
        setAttendance(response.data.data)
      );

      return response.data.data;
    } catch (error) {
      console.log(error);

      toast.error(
        error?.response?.data?.message ||
          "Unable to fetch employee attendance"
      );
    }

    dispatch(setAttendanceLoading(false));
  };
}