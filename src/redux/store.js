import { configureStore } from "@reduxjs/toolkit";

import authReducer from "./slices/authSlice";
import profileReducer from "./slices/profileSlice";
import attendanceReducer from "./slices/attendanceSlice";
import breakReducer from "./slices/breakSlice";
import leaveReducer from "./slices/leaveSlice";
import submissionReducer from "./slices/submissionSlice";
import payrollReducer from "./slices/payrollSlice";
import dashboardReducer from "./slices/dashboardSlice";
import employeeReducer from "./slices/employeeSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    profile: profileReducer,
    attendance: attendanceReducer,
    break: breakReducer,
    leave: leaveReducer,
    submission: submissionReducer,
    payroll: payrollReducer,
    dashboard: dashboardReducer,
    employee: employeeReducer,
  },
});