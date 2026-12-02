import { createSlice } from "@reduxjs/toolkit";
import { createApiThunk } from "../genericThunk";

// ----------------------------------
// 🌍 API Thunks
// ----------------------------------

// Fetch inventory
export const fetchInventory = createApiThunk("fetchInventory", {
  method: "get",
  url: "/inventory",
});

// Update stock (ADD / REDUCE)
export const updateInventoryStock = createApiThunk("updateInventoryStock", {
  method: "put",
  url: "/inventory/update-stock",
  onSuccessDispatch: fetchInventory, // refresh inventory after update
});

// ----------------------------------
// 🗂️ Slice
// ----------------------------------
const inventorySlice = createSlice({
  name: "inventory",
  initialState: {
    list: [],
    loading: false,
    error: null,
  },
  reducers: {},

  extraReducers: (builder) => {
    const thunks = [fetchInventory, updateInventoryStock];

    thunks.forEach((thunk) => {
      builder
        .addCase(thunk.pending, (state) => {
          state.loading = true;
          state.error = null;
        })

        .addCase(thunk.fulfilled, (state, action) => {
          state.loading = false;

          const type = thunk.typePrefix.split("/")[0];

          switch (type) {
            // ---------------- FETCH ----------------
            case "fetchInventory":
              state.list = action.payload.data;
              break;

            // ---------------- UPDATE ----------------
            case "updateInventoryStock": {
              const updated = action.payload.data;

              const index = state.list.findIndex(
                (i) => i.product._id === updated.product._id
              );

              if (index !== -1) {
                state.list[index] = updated; // ✅ update row
              } else {
                state.list.push(updated); // fallback (first time)
              }
              break;
            }

            default:
              break;
          }
        })

        .addCase(thunk.rejected, (state, action) => {
          state.loading = false;
          state.error = action.payload || "Something went wrong";
        });
    });
  },
});

export default inventorySlice.reducer;
