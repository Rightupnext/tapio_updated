import { createSlice } from "@reduxjs/toolkit";
import { createApiThunk } from "../genericThunk";

// ----------------------------------
// 🛒 API Thunks (Cart)
// ----------------------------------

// 1) Get Cart
export const getCart = createApiThunk("getCart", {
    method: "get",
    url: "/my-cart",
    requireAuth:false
});

// 2) Add Item to Cart
export const addToCart = createApiThunk("addToCart", {
    method: "post",
    url: "/my-cart/add",
    onSuccessDispatch: getCart,
    isMultipart: true, // if you need to send FormData (e.g., with userDetails)
    requireAuth:true
});

// 3) Update Cart Quantity
export const updateCartItem = createApiThunk("updateCartItem", {
    method: "put",
    url: "/my-cart/update",
    onSuccessDispatch: getCart,
    isMultipart: true, // if you need to send FormData (e.g., with userDetails)
    requireAuth:true
});

// 4) Remove Item From Cart
export const removeCartItem = createApiThunk("removeCartItem", {
    method: "delete",
    url: "/my-cart/remove/:productId",
    onSuccessDispatch: getCart,
    requireAuth:true
});

// (optional) Clear entire cart if backend supports it
export const clearCart = createApiThunk("clearCart", {
    method: "delete",
    url: "/my-cart/clear",
    requireAuth:true
});

// ----------------------------------
// 🗂️ Slice
// ----------------------------------
const cartSlice = createSlice({
    name: "cart",
    initialState: {
        items: [],
        totalAmount: 0,
        userDetails: null,
        loading: false,
        error: null,
    },
    reducers: {},

    extraReducers: (builder) => {
        const thunks = [
            getCart,
            addToCart,
            updateCartItem,
            removeCartItem,
            clearCart,
        ];

        thunks.forEach((thunk) => {
            builder
                // pending
                .addCase(thunk.pending, (state) => {
                    state.loading = true;
                    state.error = null;
                })

                // fulfilled
                .addCase(thunk.fulfilled, (state, action) => {
                    state.loading = false;

                    const type = thunk.typePrefix.split("/")[0];
                    const payload = action.payload;

                    switch (type) {
                        case "getCart":
                        case "updateCartItem":
                            state.items = payload.items || [];
                            state.totalAmount = payload.totalAmount || 0;
                            state.userDetails = payload.userDetails || null;
                            break;

                        case "addToCart":
                            // backend returns full cart or message
                            // normalize both possible shapes
                            if (payload.cart) {
                                // response in /add API example
                                state.items = payload.cart.items || [];
                            } else if (payload.items) {
                                state.items = payload.items;
                            }

                            // re-fetch recommended, but we still set safe value
                            state.totalAmount = payload.totalAmount ?? state.totalAmount;
                            break;

                        case "removeCartItem":
                        case "clearCart":
                            if (payload.cart) {
                                state.items = payload.cart.items || [];
                            } else if (payload.items) {
                                state.items = payload.items;
                            }
                            state.totalAmount = payload.totalAmount || 0;
                            break;
                    }
                })

                // rejected
                .addCase(thunk.rejected, (state, action) => {
                    state.loading = false;
                    state.error = action.payload || "Something went wrong";
                });
        });
    },
});

export default cartSlice.reducer;
