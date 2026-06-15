import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  attendance: [],
  loading: false,
};

const attendanceSlice = createSlice({
  name: "attendance",

  initialState,

  reducers: {
    setAttendance: (state, action) => {
      state.attendance = action.payload;
    },

    setAttendanceLoading: (state, action) => {
      state.loading = action.payload;
    },
  },
});

export const {
  setAttendance,
  setAttendanceLoading,
} = attendanceSlice.actions;

export default attendanceSlice.reducer;