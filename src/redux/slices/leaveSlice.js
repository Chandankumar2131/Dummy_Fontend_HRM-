import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  leaves: [],
};

const leaveSlice = createSlice({
  name: "leave",

  initialState,

  reducers: {
    setLeaves: (state, action) => {
      state.leaves = action.payload;
    },
  },
});

export const {
  setLeaves,
} = leaveSlice.actions;

export default leaveSlice.reducer;