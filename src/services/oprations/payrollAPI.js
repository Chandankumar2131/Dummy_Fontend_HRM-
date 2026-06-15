import { toast } from "react-hot-toast";

import { apiConnector } from "../apiConnector";
import { payrollEndpoints } from "../apis";

const {
  GENERATE_PAYROLL_API,
  GET_MY_PAYROLL_API,
  GET_ALL_PAYROLLS_API,
  GET_EMPLOYEE_PAYROLL_API,
  MARK_PAYROLL_PAID_API,
  DOWNLOAD_PAYSLIP_API,
} = payrollEndpoints;

// ==========================================
// GENERATE PAYROLL (ADMIN)
// ==========================================
export const generatePayroll = async (
  employeeId,
  month,
  year
) => {
  const toastId = toast.loading("Generating Payroll...");

  try {
    const response = await apiConnector(
      "POST",
      GENERATE_PAYROLL_API,
      {
        employeeId,
        month,
        year,
      }
    );

    if (!response.data.success) {
      throw new Error(response.data.message);
    }

    toast.success("Payroll Generated Successfully");

    return response.data;
  } catch (error) {
    console.log("GENERATE PAYROLL ERROR:", error);

    toast.error(
      error?.response?.data?.message ||
        "Failed to Generate Payroll"
    );

    throw error;
  } finally {
    toast.dismiss(toastId);
  }
};

// ==========================================
// GET MY PAYROLL (EMPLOYEE)
// ==========================================
export const getMyPayroll = async () => {
  const toastId = toast.loading("Loading Payroll...");

  try {
    const response = await apiConnector(
      "GET",
      GET_MY_PAYROLL_API
    );

    if (!response.data.success) {
      throw new Error(response.data.message);
    }

    return response.data;
  } catch (error) {
    console.log("GET MY PAYROLL ERROR:", error);

    toast.error(
      error?.response?.data?.message ||
        "Failed to Load Payroll"
    );

    throw error;
  } finally {
    toast.dismiss(toastId);
  }
};

// ==========================================
// GET ALL PAYROLLS (ADMIN)
// ==========================================
export const getAllPayrolls = async () => {
  const toastId = toast.loading("Loading Payrolls...");

  try {
    const response = await apiConnector(
      "GET",
      GET_ALL_PAYROLLS_API
    );

    if (!response.data.success) {
      throw new Error(response.data.message);
    }

    return response.data;
  } catch (error) {
    console.log("GET ALL PAYROLLS ERROR:", error);

    toast.error(
      error?.response?.data?.message ||
        "Failed to Load Payrolls"
    );

    throw error;
  } finally {
    toast.dismiss(toastId);
  }
};

// ==========================================
// GET EMPLOYEE PAYROLL (ADMIN)
// ==========================================
export const getEmployeePayroll = async (
  employeeId
) => {
  const toastId = toast.loading(
    "Loading Employee Payroll..."
  );

  try {
    const response = await apiConnector(
      "GET",
      `${GET_EMPLOYEE_PAYROLL_API}/${employeeId}`
    );

    if (!response.data.success) {
      throw new Error(response.data.message);
    }

    return response.data;
  } catch (error) {
    console.log(
      "GET EMPLOYEE PAYROLL ERROR:",
      error
    );

    toast.error(
      error?.response?.data?.message ||
        "Failed to Load Employee Payroll"
    );

    throw error;
  } finally {
    toast.dismiss(toastId);
  }
};

// ==========================================
// MARK PAYROLL AS PAID (ADMIN)
// ==========================================
export const markPayrollPaid = async (
  payrollId
) => {
  const toastId = toast.loading(
    "Updating Payroll..."
  );

  try {
    const response = await apiConnector(
      "PUT",
      `${MARK_PAYROLL_PAID_API}/${payrollId}`
    );

    if (!response.data.success) {
      throw new Error(response.data.message);
    }

    toast.success("Payroll Marked as Paid");

    return response.data;
  } catch (error) {
    console.log(
      "MARK PAYROLL PAID ERROR:",
      error
    );

    toast.error(
      error?.response?.data?.message ||
        "Failed to Update Payroll"
    );

    throw error;
  } finally {
    toast.dismiss(toastId);
  }
};

// ==========================================
// DOWNLOAD PAYSLIP
// ==========================================
export const downloadPayslip = async (
  payrollId
) => {
  const toastId = toast.loading(
    "Downloading Payslip..."
  );

  try {
    const response = await apiConnector(
      "GET",
      `${DOWNLOAD_PAYSLIP_API}/${payrollId}`,
      null,
      {
        responseType: "blob",
      }
    );

    toast.success("Payslip Downloaded");

    return response;
  } catch (error) {
    console.log(
      "DOWNLOAD PAYSLIP ERROR:",
      error
    );

    toast.error(
      error?.response?.data?.message ||
        "Failed to Download Payslip"
    );

    throw error;
  } finally {
    toast.dismiss(toastId);
  }
};