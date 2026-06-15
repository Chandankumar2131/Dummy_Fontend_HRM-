import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  submissions: [],
};

const submissionSlice = createSlice({
  name: "submission",

  initialState,

  reducers: {
    setSubmissions: (state, action) => {
      state.submissions = action.payload;
    },
  },
});

export const {
  setSubmissions,
} = submissionSlice.actions;

export default submissionSlice.reducer;