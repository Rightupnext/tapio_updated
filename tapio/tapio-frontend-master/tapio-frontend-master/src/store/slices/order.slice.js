import { createSlice } from "@reduxjs/toolkit";
import { createApiThunk } from "../genericThunk";

export const fetchOrders = createApiThunk("fetchOrders", {
  method: "get",
  url: "/orders",
});

export const fetchMyOrders = createApiThunk("fetchMyOrders", {
  method: "get",
  url: "/orders/my-orders",
  requireAuth: true,
});
export const updateOrderStatus = createApiThunk("updateOrderStatus", {
  method: "put",
  url: "/orders/update-order-status/:id",
  requireAuth: true,
});

const orderSlice = createSlice({
  name: "orders",
  initialState: {
    list: [],
    selected: null,
    myOrders: [],
    loading: false,
    error: null,
  },

  reducers: {
  updateOrderFromSocket: (state, action) => {
  const { orderId, orderStatus, paymentStatus } = action.payload;

  // update admin list
  state.list = state.list.map((o) =>
    o._id === orderId ? { ...o, orderStatus, payment: { ...o.payment, status: paymentStatus } } : o
  );

  // update myOrders
  state.myOrders = state.myOrders.map((o) =>
    o._id === orderId ? { ...o, orderStatus, payment: { ...o.payment, status: paymentStatus } } : o
  );
},
},

  extraReducers: (builder) => {
    const thunks = [fetchOrders, fetchMyOrders, updateOrderStatus];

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
            case "fetchOrders":
              state.list = action.payload.orders || [];
              break;

            case "fetchMyOrders":
              state.myOrders = action.payload.orders || [];
              break;
            case "updateOrderStatus": {
              const updatedOrder = action.payload.order;
              if (!updatedOrder) return;

              const { _id, orderStatus } = updatedOrder;

              // ✅ update admin list
              state.list = state.list.map((o) =>
                o._id === _id ? { ...o, orderStatus } : o,
              );

              // ✅ update myOrders
              state.myOrders = state.myOrders.map((o) =>
                o._id === _id ? { ...o, orderStatus } : o,
              );

              break;
            }

            default:
              break;
          }
        })

        // ❌ Rejected
        .addCase(thunk.rejected, (state, action) => {
          state.loading = false;
          state.error = action.payload || "Something went wrong";
        });
    });
  },
});
export const { updateOrderFromSocket } = orderSlice.actions;

export default orderSlice.reducer;
