import { createSlice } from "@reduxjs/toolkit";
import { createApiThunk } from "../genericThunk";
import { logout, logOutUser } from "./userSlice";

// ----------------------------------
// 🌍 API Thunks (Company Profile)
// ----------------------------------

export const fetchMyCompanyProfile = createApiThunk(
  "fetchMyCompanyProfile",
  {
    method: "get",
    url: "/company-profile/me",
  }
);

export const upsertCompanyProfile = createApiThunk(
  "upsertCompanyProfile",
  {
    method: "post",
    url: "/company-profile",
    isMultipart: true, // logo upload
  }
);

// ----------------------------------
// 🗂️ Slice
// ----------------------------------

const companyProfileSlice = createSlice({
  name: "companyProfile",
  initialState: {
    data: null,
    loading: false,
    error: null,
    success: false,
  },

  reducers: {
    clearCompanyProfileState: (state) => {
      state.error = null;
      state.success = false;
    },
  },

  extraReducers: (builder) => {
    const thunks = [fetchMyCompanyProfile, upsertCompanyProfile];

    thunks.forEach((thunk) => {
      builder
        .addCase(thunk.pending, (state) => {
          state.loading = true;
          state.error = null;
          state.success = false;
        })

        .addCase(thunk.fulfilled, (state, action) => {
          state.loading = false;

          const type = thunk.typePrefix.split("/")[0];

          switch (type) {
            case "fetchMyCompanyProfile":
              state.data = action.payload.data || null;
              break;

            case "upsertCompanyProfile":
              state.data = action.payload.data;
              state.success = true;
              break;
          }
        })

        .addCase(thunk.rejected, (state, action) => {
          state.loading = false;
          state.error = action.payload || "Something went wrong";
        });
    });

    builder
      .addCase(logout, (state) => {
        state.data = null;
        state.error = null;
        state.success = false;
      })
      .addCase(logOutUser.fulfilled, (state) => {
        state.data = null;
        state.error = null;
        state.success = false;
      });
  },
});

export const { clearCompanyProfileState } =
  companyProfileSlice.actions;

export default companyProfileSlice.reducer;
