// 401 login redirect navigationSlice.js
import { createSlice } from "@reduxjs/toolkit";

const navigationSlice = createSlice({
  name: "navigation",
  initialState: { redirectTo: null },
  reducers: {
    setRedirect: (state, action) => {
      state.redirectTo = action.payload;
    },
    clearRedirect: (state) => {
      state.redirectTo = null;
    },
  },
});

export const { setRedirect, clearRedirect } = navigationSlice.actions;
export default navigationSlice.reducer;