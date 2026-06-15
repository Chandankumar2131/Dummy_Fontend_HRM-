import { toast } from "react-hot-toast";

import { apiConnector } from "../apiConnector";
import { submissionEndpoints } from "../apis";

const {
  CREATE_SUBMISSION_API,
  GET_MY_SUBMISSIONS_API,
  GET_ALL_SUBMISSIONS_API,
  UPDATE_SUBMISSION_API,
  GET_SUBMISSION_BY_ID_API,
  DELETE_SUBMISSION_API,
} = submissionEndpoints;

// ==========================================
// CREATE SUBMISSION
// ==========================================

export function createSubmission(data) {
  return async () => {
    const toastId = toast.loading(
      "Creating Submission..."
    );

    try {
      const response = await apiConnector(
        "POST",
        CREATE_SUBMISSION_API,
        data
      );

      if (!response.data.success) {
        throw new Error(response.data.message);
      }

      toast.success(
        "Submission Created Successfully"
      );

      return response.data;
    } catch (error) {
      console.log(
        "CREATE SUBMISSION ERROR:",
        error
      );

      toast.error(
        error?.response?.data?.message ||
          "Failed to Create Submission"
      );
    } finally {
      toast.dismiss(toastId);
    }
  };
}

// ==========================================
// GET MY SUBMISSIONS
// ==========================================

export function getMySubmissions() {
  return async () => {
    try {
      const response = await apiConnector(
        "GET",
        GET_MY_SUBMISSIONS_API
      );

      if (!response.data.success) {
        throw new Error(response.data.message);
      }

      return response.data;
    } catch (error) {
      console.log(
        "GET MY SUBMISSIONS ERROR:",
        error
      );

      toast.error(
        error?.response?.data?.message ||
          "Failed to Fetch Submissions"
      );
    }
  };
}

// ==========================================
// GET ALL SUBMISSIONS (ADMIN)
// ==========================================

export function getAllSubmissions() {
  return async () => {
    try {
      const response = await apiConnector(
        "GET",
        GET_ALL_SUBMISSIONS_API
      );

      if (!response.data.success) {
        throw new Error(response.data.message);
      }

      return response.data;
    } catch (error) {
      console.log(
        "GET ALL SUBMISSIONS ERROR:",
        error
      );

      toast.error(
        error?.response?.data?.message ||
          "Failed to Fetch Submissions"
      );
    }
  };
}

// ==========================================
// UPDATE SUBMISSION
// ==========================================

export function updateSubmission(
  submissionId,
  data
) {
  return async () => {
    const toastId = toast.loading(
      "Updating Submission..."
    );

    try {
      const response = await apiConnector(
        "PUT",
        `${UPDATE_SUBMISSION_API}/${submissionId}`,
        data
      );

      if (!response.data.success) {
        throw new Error(response.data.message);
      }

      toast.success(
        "Submission Updated Successfully"
      );

      return response.data;
    } catch (error) {
      console.log(
        "UPDATE SUBMISSION ERROR:",
        error
      );

      toast.error(
        error?.response?.data?.message ||
          "Failed to Update Submission"
      );
    } finally {
      toast.dismiss(toastId);
    }
  };
}

// ==========================================
// GET SUBMISSION BY ID
// ==========================================

export function getSubmissionById(
  submissionId
) {
  return async () => {
    try {
      const response = await apiConnector(
        "GET",
        `${GET_SUBMISSION_BY_ID_API}/${submissionId}`
      );

      if (!response.data.success) {
        throw new Error(response.data.message);
      }

      return response.data;
    } catch (error) {
      console.log(
        "GET SUBMISSION BY ID ERROR:",
        error
      );

      toast.error(
        error?.response?.data?.message ||
          "Failed to Fetch Submission"
      );
    }
  };
}

// ==========================================
// DELETE SUBMISSION
// ==========================================

export function deleteSubmission(
  submissionId
) {
  return async () => {
    const toastId = toast.loading(
      "Deleting Submission..."
    );

    try {
      const response = await apiConnector(
        "DELETE",
        `${DELETE_SUBMISSION_API}/${submissionId}`
      );

      if (!response.data.success) {
        throw new Error(response.data.message);
      }

      toast.success(
        "Submission Deleted Successfully"
      );

      return response.data;
    } catch (error) {
      console.log(
        "DELETE SUBMISSION ERROR:",
        error
      );

      toast.error(
        error?.response?.data?.message ||
          "Failed to Delete Submission"
      );
    } finally {
      toast.dismiss(toastId);
    }
  };
}