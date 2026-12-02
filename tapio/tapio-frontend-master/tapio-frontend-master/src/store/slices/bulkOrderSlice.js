import { createSlice } from "@reduxjs/toolkit";
import { createApiThunk } from "../genericThunk";

// ---------------------------------- 
// THUNKS
// ----------------------------------

export const bulkUploadOrder = createApiThunk("bulkUploadOrder", {
  method: "post",
  url: "/nfc-bulk-orders/bulk-upload",
  isMultipart: true,
  requireAuth: true,
});

export const getAllBulkOrders = createApiThunk("getAllBulkOrders", {
  method: "get",
  url: "/nfc-bulk-orders",
  requireAuth: true,
});

export const getBulkOrderById = createApiThunk("getBulkOrderById", {
  method: "get",
  url: "/nfc-bulk-orders/:id", // pass `id` via thunk argument if your genericThunk supports path params
  requireAuth: true,
});

// ----------------------------------
// SLICE
// ----------------------------------

const bulkOrderSlice = createSlice({
  name: "bulkOrder",

  initialState: {
    // bulkUploadOrder
    loading: false,
    error: null,
    success: false,
    order: null,

    // getAllBulkOrders
    ordersLoading: false,
    ordersError: null,
    orders: [],

    // getBulkOrderById
    orderDetailLoading: false,
    orderDetailError: null,
    orderDetail: null,
  },

  reducers: {
    resetBulkOrderState: (state) => {
      state.loading = false;
      state.error = null;
      state.success = false;
      state.order = null;
    },

    resetOrdersState: (state) => {
      state.ordersLoading = false;
      state.ordersError = null;
      state.orders = [];
    },

    resetOrderDetailState: (state) => {
      state.orderDetailLoading = false;
      state.orderDetailError = null;
      state.orderDetail = null;
    },
  },

  extraReducers: (builder) => {
    builder

      // ----------------------------------
      // bulkUploadOrder
      // ----------------------------------
      .addCase(bulkUploadOrder.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(bulkUploadOrder.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.order = action.payload.order;
      })
      .addCase(bulkUploadOrder.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Bulk upload failed";
      })

      // ----------------------------------
      // getAllBulkOrders
      // ----------------------------------
      .addCase(getAllBulkOrders.pending, (state) => {
        state.ordersLoading = true;
        state.ordersError = null;
      })
      .addCase(getAllBulkOrders.fulfilled, (state, action) => {
        state.ordersLoading = false;
        state.orders = action.payload.orders ?? action.payload;
      })
      .addCase(getAllBulkOrders.rejected, (state, action) => {
        state.ordersLoading = false;
        state.ordersError = action.payload || "Failed to fetch bulk orders";
      })

      // ----------------------------------
      // getBulkOrderById
      // ----------------------------------
      .addCase(getBulkOrderById.pending, (state) => {
        state.orderDetailLoading = true;
        state.orderDetailError = null;
      })
      .addCase(getBulkOrderById.fulfilled, (state, action) => {
        state.orderDetailLoading = false;
        state.orderDetail = action.payload.order ?? action.payload;
      })
      .addCase(getBulkOrderById.rejected, (state, action) => {
        state.orderDetailLoading = false;
        state.orderDetailError = action.payload || "Failed to fetch bulk order";
      });
  },
});

// ----------------------------------
// EXPORTS
// ----------------------------------
export const {
  resetBulkOrderState,
  resetOrdersState,
  resetOrderDetailState,
} = bulkOrderSlice.actions;

export default bulkOrderSlice.reducer;