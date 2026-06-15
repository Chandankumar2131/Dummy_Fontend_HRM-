const BASE_URL = import.meta.env.VITE_APP_BASE_URL;

// ==========================================
// AUTH & EMPLOYEE MANAGEMENT
// ==========================================
export const authEndpoints = {
  LOGIN_API: BASE_URL + "/auth/login",

  CREATE_EMPLOYEE_API: BASE_URL + "/auth/create-employee",
  GET_ALL_EMPLOYEES_API: BASE_URL + "/auth/employees",
  DEACTIVATE_EMPLOYEE_API: BASE_URL + "/auth/deactivate", // + /:id
  CREATE_ADMIN_API: BASE_URL + "/auth/create-admin",

  // PROFILE
  GET_PROFILE_API: BASE_URL + "/auth/profile",
  UPDATE_PROFILE_API: BASE_URL + "/auth/profile/update",
  UPDATE_PROFILE_DETAILS_API: BASE_URL + "/auth/profile/details",
  CHANGE_PASSWORD_API: BASE_URL + "/auth/change-password",
};
 
// ==========================================
// ATTENDANCE
// ==========================================
export const attendanceEndpoints = {
  CHECKIN_API: BASE_URL + "/attendance/checkin",
  CHECKOUT_API: BASE_URL + "/attendance/checkout",

  GET_MY_ATTENDANCE_API: BASE_URL + "/attendance/my-attendance",
  GET_MONTHLY_ATTENDANCE_API: BASE_URL + "/attendance/month",
  GET_ATTENDANCE_SUMMARY_API: BASE_URL + "/attendance/summary",

  // ADMIN
  GET_ALL_ATTENDANCE_API: BASE_URL + "/attendance/all",
  GET_EMPLOYEE_ATTENDANCE_API: BASE_URL + "/attendance/employee", // + /:employeeId
};

// ==========================================
// BREAK MANAGEMENT
// ==========================================
export const breakEndpoints = {
  START_BREAK_API: BASE_URL + "/break/start",
  END_BREAK_API: BASE_URL + "/break/end",

  GET_MY_BREAKS_API: BASE_URL + "/break/my-breaks",
  GET_TODAY_BREAKS_API: BASE_URL + "/break/today",
};

// ==========================================
// LEAVE MANAGEMENT
// ==========================================
export const leaveEndpoints = {
  APPLY_LEAVE_API: BASE_URL + "/leave/apply",
  GET_MY_LEAVES_API: BASE_URL + "/leave/my-leaves",

  GET_ALL_LEAVES_API: BASE_URL + "/leave/all",

  APPROVE_LEAVE_API: BASE_URL + "/leave/approve", // + /:leaveId
  REJECT_LEAVE_API: BASE_URL + "/leave/reject",   // + /:leaveId

  GET_LEAVE_BY_ID_API: BASE_URL + "/leave", // + /:leaveId
};

// ==========================================
// DASHBOARD
// ==========================================
export const dashboardEndpoints = {
  ADMIN_DASHBOARD_API: BASE_URL + "/dashboard/admin",
  LIVE_EMPLOYEES_API: BASE_URL + "/dashboard/live-employees",

  // GET_EMPLOYEE_DASHBOARD_API: BASE_URL + "/dashboard/employee",
  GET_EMPLOYEE_DASHBOARD_API: BASE_URL + "/dashboard/employee-dashboard",

  DEPARTMENT_ANALYTICS_API: BASE_URL + "/dashboard/department-analytics",
  TODAY_ATTENDANCE_API: BASE_URL + "/dashboard/today-attendance",
  EMPLOYEES_ON_BREAK_API: BASE_URL + "/dashboard/on-break",
  LATE_EMPLOYEES_API: BASE_URL + "/dashboard/late-employees",

  EMPLOYEE_TIMELINE_API: BASE_URL + "/dashboard/employee", // + /:employeeId/timeline
};

// ==========================================
// PAYROLL
// ==========================================
export const payrollEndpoints = {
  GENERATE_PAYROLL_API: BASE_URL + "/payroll/generate",
  GET_MY_PAYROLL_API: BASE_URL + "/payroll/my-payroll",

  GET_ALL_PAYROLLS_API: BASE_URL + "/payroll/all",
  GET_EMPLOYEE_PAYROLL_API: BASE_URL + "/payroll/employee", // + /:employeeId

  MARK_PAYROLL_PAID_API: BASE_URL + "/payroll/pay", // + /:payrollId
  DOWNLOAD_PAYSLIP_API: BASE_URL + "/payroll/payslip", // + /:payrollId
};

// ==========================================
// SALARY STRUCTURE
// ==========================================
export const salaryEndpoints = {
  CREATE_SALARY_STRUCTURE_API: BASE_URL + "/salary/create",
  UPDATE_SALARY_STRUCTURE_API: BASE_URL + "/salary/update", // + /:employeeId

  GET_MY_SALARY_API: BASE_URL + "/salary/my-salary",
  GET_EMPLOYEE_SALARY_API: BASE_URL + "/salary", // + /:employeeId
};

// ==========================================
// SUBMISSIONS
// ==========================================
export const submissionEndpoints = {
  CREATE_SUBMISSION_API: BASE_URL + "/submission/create",
  GET_MY_SUBMISSIONS_API: BASE_URL + "/submission/my-submissions",

  UPDATE_SUBMISSION_API: BASE_URL + "/submission/update", // + /:submissionId

  GET_ALL_SUBMISSIONS_API: BASE_URL + "/submission/all",
  GET_SUBMISSION_BY_ID_API: BASE_URL + "/submission", // + /:submissionId

  DELETE_SUBMISSION_API: BASE_URL + "/submission", // + /:submissionId
};