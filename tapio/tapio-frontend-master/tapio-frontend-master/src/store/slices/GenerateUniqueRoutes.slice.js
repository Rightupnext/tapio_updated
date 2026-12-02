import { createSlice } from "@reduxjs/toolkit";
import { createApiThunk } from "../genericThunk";

// ----------------------------------
// 🌍 API Thunk
// ----------------------------------
export const generateRoutes = createApiThunk("generateRoutes", {
  method: "post",
  url: "/unique/generate-route",
  requireAuth:true,
});

// ----------------------------------
// 🗂️ Slice
// ----------------------------------
const generateRouteSlice = createSlice({
  name: "generateUniqueRoutes",

  initialState: {
    routes: [],
    loading: false,
    error: null,
  },

  reducers: {
    clearRoutes: (state) => {
      state.routes = [];
    },
  },

  extraReducers: (builder) => {
    const thunks = [generateRoutes];

    thunks.forEach((thunk) => {
      builder

        // ⏳ Pending
        .addCase(thunk.pending, (state) => {
          state.loading = true;
          state.error = null;
        })

        // ✅ Fulfilled
        .addCase(thunk.fulfilled, (state, action) => {
          state.loading = false;

          const type = thunk.typePrefix.split("/")[0];

          switch (type) {
            case "generateRoutes":
              state.routes = action.payload.routes || [];
              break;

            default:
              break;
          }
        })

        // ❌ Rejected
        .addCase(thunk.rejected, (state, action) => {
          state.loading = false;
          state.error = action.payload || "Failed to generate routes";
        });
    });
  },
});

// ----------------------------------
// 📦 Exports
// ----------------------------------
export const { clearRoutes } = generateRouteSlice.actions;
export default generateRouteSlice.reducer;
