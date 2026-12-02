import { createSlice } from "@reduxjs/toolkit";
import { createApiThunk } from "../genericThunk";

// ----------------------------------
// 🌍 API Thunks (Category)
// ----------------------------------
export const fetchCategories = createApiThunk("fetchCategories", {
  method: "get",
  url: "/categories",
  requireAuth:false
});

export const fetchCategoryById = createApiThunk("fetchCategoryById", {
  method: "get",
  url: "/categories/:id",
  requireAuth:false
});

export const createCategory = createApiThunk("createCategory", {
  method: "post",
  url: "/categories",
  isMultipart: true, // if image upload via FormData
   requireAuth:true
});

export const updateCategory = createApiThunk("updateCategory", {
  method: "put",
  url: "/categories/:id",
  isMultipart: true,
   requireAuth:true
});

export const deleteCategory = createApiThunk("deleteCategory", {
  method: "delete",
  url: "/categories/:id",
   requireAuth:true
});

// ----------------------------------
// 🗂️ Slice
// ----------------------------------
const categorySlice = createSlice({
  name: "categories",
  initialState: {
    list: [],
    selected: null,
    loading: false,
    error: null,
  },
  reducers: {},

  extraReducers: (builder) => {
    const thunks = [
      fetchCategories,
      fetchCategoryById,
      createCategory,
      updateCategory,
      deleteCategory,
    ];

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
            case "fetchCategories":
              state.list = action.payload.data;
              break;

            case "fetchCategoryById":
              state.selected = action.payload.data || null;
              break;

            case "createCategory":
              state.list.push(action.payload.data);
              break;

            case "updateCategory": {
              const updated = action.payload.data;
              state.list = state.list.map((c) =>
                c._id === updated._id ? updated : c
              );
              break;
            }

            case "deleteCategory": {
              const deletedId = action.meta.arg.id; // ✅ FIX HERE
              state.list = state.list.filter((c) => c._id !== deletedId);
              break;
            }
          }
        })

        .addCase(thunk.rejected, (state, action) => {
          state.loading = false;
          state.error = action.payload || "Something went wrong";
        });
    });
  },
});

export default categorySlice.reducer;
