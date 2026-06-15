import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  breaks: [],
};

const breakSlice = createSlice({
  name: "break",

  initialState,

  reducers: {
    setBreaks: (state, action) => {
      state.breaks = action.payload;
    },
  },
});

export const {
  setBreaks,
} = breakSlice.actions;

export default breakSlice.reducer;