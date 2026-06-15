import { toast } from "react-hot-toast";

import { apiConnector } from "../apiConnector";
import { salaryEndpoints } from "../apis";

const {
  CREATE_SALARY_STRUCTURE_API,
  UPDATE_SALARY_STRUCTURE_API,
  GET_MY_SALARY_API,
  GET_EMPLOYEE_SALARY_API,
} = salaryEndpoints;

// ==========================================
// CREATE SALARY STRUCTURE (ADMIN)
// ==========================================
export function createSalaryStructure(data) {
  return async () => {
    const toastId = toast.loading("Creating Salary Structure...");

    try {
      const response = await apiConnector(
        "POST",
        CREATE_SALARY_STRUCTURE_API,
        data
      );

      if (!response.data.success) {
        throw new Error(response.data.message);
      }

      toast.success("Salary Structure Created");

      return response.data;
    } catch (error) {
      console.log("CREATE SALARY ERROR:", error);

      toast.error(
        error?.response?.data?.message ||
          "Failed to create salary structure"
      );
    } finally {
      toast.dismiss(toastId);
    }
  };
}

// ==========================================
// UPDATE SALARY STRUCTURE (ADMIN)
// ==========================================
export function updateSalaryStructure(employeeId, data) {
  return async () => {
    const toastId = toast.loading("Updating Salary Structure...");

    try {
      const response = await apiConnector(
        "PUT",
        `${UPDATE_SALARY_STRUCTURE_API}/${employeeId}`,
        data
      );

      if (!response.data.success) {
        throw new Error(response.data.message);
      }

      toast.success("Salary Structure Updated");

      return response.data;
    } catch (error) {
      console.log("UPDATE SALARY ERROR:", error);

      toast.error(
        error?.response?.data?.message ||
          "Failed to update salary structure"
      );
    } finally {
      toast.dismiss(toastId);
    }
  };
}

// ==========================================
// GET MY SALARY (EMPLOYEE)
// ==========================================
export function getMySalary() {
  return async () => {
    try {
      const response = await apiConnector(
        "GET",
        GET_MY_SALARY_API
      );

      if (!response.data.success) {
        throw new Error(response.data.message);
      }

      return response.data;
    } catch (error) {
      console.log("GET MY SALARY ERROR:", error);

      toast.error(
        error?.response?.data?.message ||
          "Failed to fetch salary details"
      );
    }
  };
}

// ==========================================
// GET EMPLOYEE SALARY (ADMIN)
// ==========================================
export function getEmployeeSalary(employeeId) {
  return async () => {
    try {
      const response = await apiConnector(
        "GET",
        `${GET_EMPLOYEE_SALARY_API}/${employeeId}`
      );

      if (!response.data.success) {
        throw new Error(response.data.message);
      }

      return response.data;
    } catch (error) {
      console.log("GET EMPLOYEE SALARY ERROR:", error);

      toast.error(
        error?.response?.data?.message ||
          "Failed to fetch employee salary"
      );
    }
  };
}