import { createSlice } from "@reduxjs/toolkit";
import { createApiThunk } from "../genericThunk";

// ----------------------------------
// 🚚 API Thunk
// ----------------------------------
export const calculateShipping = createApiThunk("calculateShipping", {
  method: "post",
  url: "/shipping/calculate",
});

// ----------------------------------
// 🗂️ Slice
// ----------------------------------
const shiprocketSlice = createSlice({
  name: "shiprocket",
  initialState: {
    couriers: [],
    cheapest: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearShipping: (state) => {
      state.couriers = [];
      state.cheapest = null;
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    const thunks = [calculateShipping];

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
            case "calculateShipping": {
              const couriers = action.payload.data || [];
              state.couriers = couriers;

              // auto pick cheapest
              state.cheapest =
                couriers.length > 0
                  ? couriers.reduce((min, c) =>
                      c.rate < min.rate ? c : min
                    )
                  : null;
              break;
            }

            default:
              break;
          }
        })

        // ❌ Rejected
        .addCase(thunk.rejected, (state, action) => {
          state.loading = false;
          state.error = action.payload || "Failed to calculate shipping";
        });
    });
  },
});

export const { clearShipping } = shiprocketSlice.actions;
export default shiprocketSlice.reducer;
