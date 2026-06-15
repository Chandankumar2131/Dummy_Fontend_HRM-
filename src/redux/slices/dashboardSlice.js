import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  dashboard: null,          // Admin Dashboard
  employeeDashboard: null,  // Employee Dashboard
  loading: false,
};

const dashboardSlice = createSlice({
  name: "dashboard",

  initialState,

  reducers: {
    setDashboard: (state, action) => {
      state.dashboard = action.payload;
    },

    setEmployeeDashboard: (state, action) => {
      
      state.employeeDashboard = action.payload;
    },

    setLoading: (state, action) => {
      state.loading = action.payload;
    },
  },
});

export const {
  setDashboard,
  setEmployeeDashboard,
  setLoading,
} = dashboardSlice.actions;

export default dashboardSlice.reducer;