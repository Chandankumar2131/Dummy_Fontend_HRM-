import { toast } from "react-hot-toast";

import { apiConnector } from "../apiConnector";
import { leaveEndpoints } from "../apis";

const {
  APPLY_LEAVE_API,
  GET_MY_LEAVES_API,
  GET_ALL_LEAVES_API,
  APPROVE_LEAVE_API,
  REJECT_LEAVE_API,
  GET_LEAVE_BY_ID_API,
} = leaveEndpoints;

// ==========================================
// APPLY LEAVE
// ==========================================

export const applyLeave = async (data) => {
  const toastId = toast.loading("Applying Leave...");

  try {
    const response = await apiConnector(
      "POST",
      APPLY_LEAVE_API,
      data
    );

    if (!response.data.success) {
      throw new Error(response.data.message);
    }

    toast.success("Leave Applied Successfully");

    return response.data;
  } catch (error) {
    console.log("APPLY LEAVE API ERROR:", error);

    toast.error(
      error?.response?.data?.message ||
        "Failed to Apply Leave"
    );
  } finally {
    toast.dismiss(toastId);
  }
};

// ==========================================
// GET MY LEAVES
// ==========================================

export const getMyLeaves = async () => {
  const toastId = toast.loading("Loading...");

  let result = [];

  try {
    const response = await apiConnector(
      "GET",
      GET_MY_LEAVES_API
    );

    if (!response.data.success) {
      throw new Error(response.data.message);
    }

    result = response.data.data;
  } catch (error) {
    console.log("GET MY LEAVES API ERROR:", error);

    toast.error(
      error?.response?.data?.message ||
        "Unable to Fetch Leaves"
    );
  }

  toast.dismiss(toastId);

  return result;
};

// ==========================================
// GET ALL LEAVES (ADMIN)
// ==========================================

export const getAllLeaves = async () => {
  const toastId = toast.loading("Loading...");

  let result = [];

  try {
    const response = await apiConnector(
      "GET",
      GET_ALL_LEAVES_API
    );

    if (!response.data.success) {
      throw new Error(response.data.message);
    }

    result = response.data.data;
  } catch (error) {
    console.log("GET ALL LEAVES API ERROR:", error);

    toast.error(
      error?.response?.data?.message ||
        "Unable to Fetch Leaves"
    );
  }

  toast.dismiss(toastId);

  return result;
};

// ==========================================
// APPROVE LEAVE (ADMIN)
// ==========================================

export const approveLeave = async (leaveId) => {
  const toastId = toast.loading("Approving Leave...");

  try {
    const response = await apiConnector(
      "PUT",
      `${APPROVE_LEAVE_API}/${leaveId}`
    );

    if (!response.data.success) {
      throw new Error(response.data.message);
    }

    toast.success("Leave Approved");

    return response.data;
  } catch (error) {
    console.log("APPROVE LEAVE API ERROR:", error);

    toast.error(
      error?.response?.data?.message ||
        "Failed to Approve Leave"
    );
  } finally {
    toast.dismiss(toastId);
  }
};

// ==========================================
// REJECT LEAVE (ADMIN)
// ==========================================

export const rejectLeave = async (leaveId) => {
  const toastId = toast.loading("Rejecting Leave...");

  try {
    const response = await apiConnector(
      "PUT",
      `${REJECT_LEAVE_API}/${leaveId}`
    );

    if (!response.data.success) {
      throw new Error(response.data.message);
    }

    toast.success("Leave Rejected");

    return response.data;
  } catch (error) {
    console.log("REJECT LEAVE API ERROR:", error);

    toast.error(
      error?.response?.data?.message ||
        "Failed to Reject Leave"
    );
  } finally {
    toast.dismiss(toastId);
  }
};

// ==========================================
// GET LEAVE BY ID
// ==========================================

export const getLeaveById = async (leaveId) => {
  const toastId = toast.loading("Loading...");

  let result = null;

  try {
    const response = await apiConnector(
      "GET",
      `${GET_LEAVE_BY_ID_API}/${leaveId}`
    );

    if (!response.data.success) {
      throw new Error(response.data.message);
    }

    result = response.data.data;
  } catch (error) {
    console.log("GET LEAVE BY ID API ERROR:", error);

    toast.error(
      error?.response?.data?.message ||
        "Unable to Fetch Leave"
    );
  }

  toast.dismiss(toastId);

  return result;
};