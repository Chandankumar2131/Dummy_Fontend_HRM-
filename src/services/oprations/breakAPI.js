import { toast } from "react-hot-toast";

import { setLoading } from "../../slices/breakSlice";
import { apiConnector } from "../apiConnector";
import { breakEndpoints } from "../apis";

const {
  START_BREAK_API,
  END_BREAK_API,
  GET_MY_BREAKS_API,
  GET_TODAY_BREAKS_API,
} = breakEndpoints;

// ==========================================
// START BREAK
// ==========================================

export function startBreak(reason = "") {
  return async (dispatch) => {
    const toastId = toast.loading("Starting Break...");
    dispatch(setLoading(true));

    try {
      const response = await apiConnector(
        "POST",
        START_BREAK_API,
        { reason }
      );

      console.log("START BREAK RESPONSE:", response);

      if (!response.data.success) {
        throw new Error(response.data.message);
      }

      toast.success("Break Started");

      return response.data;
    } catch (error) {
      console.log("START BREAK ERROR:", error);

      toast.error(
        error.response?.data?.message || "Failed to Start Break"
      );
    }

    dispatch(setLoading(false));
    toast.dismiss(toastId);
  };
}

// ==========================================
// END BREAK
// ==========================================

export function endBreak() {
  return async (dispatch) => {
    const toastId = toast.loading("Ending Break...");
    dispatch(setLoading(true));

    try {
      const response = await apiConnector(
        "POST",
        END_BREAK_API
      );

      console.log("END BREAK RESPONSE:", response);

      if (!response.data.success) {
        throw new Error(response.data.message);
      }

      toast.success("Break Ended Successfully");

      return response.data;
    } catch (error) {
      console.log("END BREAK ERROR:", error);

      toast.error(
        error.response?.data?.message || "Failed to End Break"
      );
    }

    dispatch(setLoading(false));
    toast.dismiss(toastId);
  };
}

// ==========================================
// GET MY BREAKS
// ==========================================

export function getMyBreaks() {
  return async (dispatch) => {
    const toastId = toast.loading("Loading Breaks...");
    dispatch(setLoading(true));

    try {
      const response = await apiConnector(
        "GET",
        GET_MY_BREAKS_API
      );

      console.log("GET MY BREAKS RESPONSE:", response);

      if (!response.data.success) {
        throw new Error(response.data.message);
      }

      return response.data.data;
    } catch (error) {
      console.log("GET MY BREAKS ERROR:", error);

      toast.error(
        error.response?.data?.message ||
          "Failed to Fetch Breaks"
      );
    }

    dispatch(setLoading(false));
    toast.dismiss(toastId);
  };
}

// ==========================================
// GET TODAY BREAKS
// ==========================================

export function getTodayBreaks() {
  return async (dispatch) => {
    const toastId = toast.loading("Loading Today's Breaks...");
    dispatch(setLoading(true));

    try {
      const response = await apiConnector(
        "GET",
        GET_TODAY_BREAKS_API
      );

      console.log("GET TODAY BREAKS RESPONSE:", response);

      if (!response.data.success) {
        throw new Error(response.data.message);
      }

      return response.data.data;
    } catch (error) {
      console.log("GET TODAY BREAKS ERROR:", error);

      toast.error(
        error.response?.data?.message ||
          "Failed to Fetch Today's Breaks"
      );
    }

    dispatch(setLoading(false));
    toast.dismiss(toastId);
  };
}