import { createSlice } from "@reduxjs/toolkit";
import { createApiThunk } from "../genericThunk";

// ----------------------------------
// 🌍 API Thunks (Product)
// ----------------------------------

// GET ALL PRODUCTS
export const fetchProducts = createApiThunk("fetchProducts", {
  method: "get",
  url: "/products",
});

// GET PRODUCT BY ID
export const fetchProductById = createApiThunk("fetchProductById", {
  method: "get",
  url: "/products/:id",
});

// CREATE PRODUCT (multipart)
export const createProduct = createApiThunk("createProduct", {
  method: "post",
  url: "/products",
  isMultipart: true,
});

// UPDATE PRODUCT (multipart)
export const updateProduct = createApiThunk("updateProduct", {
  method: "put",
  url: "/products/:id",
  isMultipart: true,
});

// DELETE PRODUCT
export const deleteProduct = createApiThunk("deleteProduct", {
  method: "delete",
  url: "/products/:id",
});

// ----------------------------------
// 🗂️ Slice
// ----------------------------------
const productSlice = createSlice({
  name: "products",
  initialState: {
    list: [],
    selected: null,
    loading: false,
    error: null,
  },
  reducers: {},

  extraReducers: (builder) => {
    const thunks = [
      fetchProducts,
      fetchProductById,
      createProduct,
      updateProduct,
      deleteProduct,
    ];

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
            case "fetchProducts":
              state.list = action.payload.data;
              break;

            case "fetchProductById":
              state.selected = action.payload.data || null;
              break;

            case "createProduct":
              state.list.push(action.payload.data);
              break;

            case "updateProduct": {
              const updated = action.payload.data;
              state.list = state.list.map((p) =>
                p._id === updated._id ? updated : p
              );
              break;
            }

            case "deleteProduct": {
              const deletedId = action.meta.arg.id; // IMPORTANT
              state.list = state.list.filter((p) => p._id !== deletedId);
              break;
            }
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

export default productSlice.reducer;
