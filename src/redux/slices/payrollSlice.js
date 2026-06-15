import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  payrolls: [],
};

const payrollSlice = createSlice({
  name: "payroll",

  initialState,

  reducers: {
    setPayrolls: (state, action) => {
      state.payrolls = action.payload;
    },
  },
});

export const {
  setPayrolls,
} = payrollSlice.actions;

export default payrollSlice.reducer;