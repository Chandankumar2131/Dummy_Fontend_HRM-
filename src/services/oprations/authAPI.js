import { toast } from "react-hot-toast";

import { apiConnector } from "../apiConnector";
import { authEndpoints } from "../apis";

import { setLoading, setToken } from "../../redux/slices/authSlice";
import { setUser } from "../../redux/slices/profileSlice";

const {
  LOGIN_API,
  CREATE_EMPLOYEE_API,
  CREATE_ADMIN_API,
  GET_PROFILE_API,
  UPDATE_PROFILE_API,
  UPDATE_PROFILE_DETAILS_API,
  CHANGE_PASSWORD_API,
  DEACTIVATE_EMPLOYEE_API,
  GET_ALL_EMPLOYEES_API,
} = authEndpoints;

// ==========================================
// LOGIN
// ==========================================

export function login(email, password, navigate) {
  return async (dispatch) => {
    const toastId = toast.loading("Logging in...");

    dispatch(setLoading(true));

    try {
      const response = await apiConnector(  
        "POST",
        LOGIN_API,
        {
          email,
          password,
        }
      );

      if (!response.data.success) {
        throw new Error(response.data.message);
      }

      const { token, user } = response.data;
      console.log("Full Response:", response.data);
console.log("User:", user);
console.log("Account Type:", user?.accountType);

      dispatch(setToken(token));
      dispatch(setUser(user));

      localStorage.setItem("token", token);

      localStorage.setItem(
        "user",
        JSON.stringify(user)
      );

      toast.success("Login Successful");

      if (user.accountType === "Admin") {
        navigate("/admin/dashboard");
      } else if (
        user.accountType === "Employee"
      ) {
        navigate("/employee/dashboard");
      } else {
        navigate("/");
      }
    } catch (error) {
      console.error(error);

      toast.error(
        error?.response?.data?.message ||
          error?.message ||
          "Login Failed"
      );
    }

    dispatch(setLoading(false));
    toast.dismiss(toastId);
  };
}
// ==========================================
// CREATE EMPLOYEE
// ==========================================

export function createEmployee(
  data,
  token
) {
  return async () => {
    const toastId =
      toast.loading("Creating Employee...");

    try {
      const response =
        await apiConnector(
          "POST",
          CREATE_EMPLOYEE_API,
          data,
          {
            Authorization: `Bearer ${token}`,
          }
        );

      if (!response.data.success) {
        throw new Error(
          response.data.message
        );
      }

      toast.success(
        "Employee Created Successfully"
      );

      return response.data;
    } catch (error) {
      console.log(error);

      toast.error(
        error.response?.data?.message
      );
    }

    toast.dismiss(toastId);
  };
}

// ==========================================
// CREATE ADMIN
// ==========================================

export function createAdmin(
  data,
  token
) {
  return async () => {
    const toastId =
      toast.loading("Creating Admin...");

    try {
      const response =
        await apiConnector(
          "POST",
          CREATE_ADMIN_API,
          data,
          {
            Authorization: `Bearer ${token}`,
          }
        );

      if (!response.data.success) {
        throw new Error(
          response.data.message
        );
      }

      toast.success(
        "Admin Created Successfully"
      );

      return response.data;
    } catch (error) {
      console.log(error);

      toast.error(
        error.response?.data?.message
      );
    }

    toast.dismiss(toastId);
  };
}

// ==========================================
// GET PROFILE
// ==========================================

export async function getProfile(
  token
) {
  try {
    const response =
      await apiConnector(
        "GET",
        GET_PROFILE_API,
        null,
        {
          Authorization: `Bearer ${token}`,
        }
      );

    return response.data;
  } catch (error) {
    console.log(error);
  }
}

// ==========================================
// UPDATE PROFILE
// ==========================================

export function updateProfile(
  data,
  token
) {
  return async () => {
    const toastId =
      toast.loading("Updating Profile...");

    try {
      const response =
        await apiConnector(
          "PUT",
          UPDATE_PROFILE_API,
          data,
          {
            Authorization: `Bearer ${token}`,
          }
        );

      if (!response.data.success) {
        throw new Error(
          response.data.message
        );
      }

      toast.success(
        "Profile Updated"
      );

      return response.data;
    } catch (error) {
      console.log(error);

      toast.error(
        error.response?.data?.message
      );
    }

    toast.dismiss(toastId);
  };
}

// ==========================================
// UPDATE PROFILE DETAILS
// ==========================================

export function updateProfileDetails(
  data,
  token
) {
  return async () => {
    const toastId =
      toast.loading("Updating...");

    try {
      const response =
        await apiConnector(
          "PUT",
          UPDATE_PROFILE_DETAILS_API,
          data,
          {
            Authorization: `Bearer ${token}`,
          }
        );

      if (!response.data.success) {
        throw new Error(
          response.data.message
        );
      }

      toast.success(
        "Details Updated Successfully"
      );

      return response.data;
    } catch (error) {
      console.log(error);

      toast.error(
        error.response?.data?.message
      );
    }

    toast.dismiss(toastId);
  };
}

// ==========================================
// CHANGE PASSWORD
// ==========================================

export function changePassword(
  data,
  token
) {
  return async () => {
    const toastId =
      toast.loading("Changing Password...");

    try {
      const response =
        await apiConnector(
          "PUT",
          CHANGE_PASSWORD_API,
          data,
          {
            Authorization: `Bearer ${token}`,
          }
        );

      if (!response.data.success) {
        throw new Error(
          response.data.message
        );
      }

      toast.success(
        "Password Changed Successfully"
      );

      return response.data;
    } catch (error) {
      console.log(error);

      toast.error(
        error.response?.data?.message
      );
    }

    toast.dismiss(toastId);
  };
}

// ==========================================
// DEACTIVATE EMPLOYEE
// ==========================================

export function deactivateEmployee(
  employeeId,
  token
) {
  return async () => {
    const toastId =
      toast.loading("Deactivating...");

    try {
      const response =
        await apiConnector(
          "PUT",
          `${DEACTIVATE_EMPLOYEE_API}/${employeeId}`,
          {},
          {
            Authorization: `Bearer ${token}`,
          }
        );

      if (!response.data.success) {
        throw new Error(
          response.data.message
        );
      }

      toast.success(
        "Employee Deactivated"
      );

      return response.data;
    } catch (error) {
      console.log(error);

      toast.error(
        error.response?.data?.message
      );
    }

    toast.dismiss(toastId);
  };
}

// ==========================================
// GET ALL EMPLOYEES
// ==========================================

export async function getAllEmployees(
  token
) {
  try {
    const response =
      await apiConnector(
        "GET",
        GET_ALL_EMPLOYEES_API,
        null,
        {
          Authorization: `Bearer ${token}`,
        }
      );

    return response.data;
  } catch (error) {
    console.log(error);
  }
}

// ==========================================
// LOGOUT
// ==========================================

export function logout(
  navigate
) {
  return (dispatch) => {
    dispatch(setToken(null));
    dispatch(setUser(null));

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    toast.success("Logged Out");

    navigate("/");
  };
}