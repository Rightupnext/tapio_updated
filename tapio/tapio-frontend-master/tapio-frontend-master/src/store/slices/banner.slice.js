import { createSlice } from "@reduxjs/toolkit";
import { createApiThunk } from "../genericThunk";

// ----------------------------------
// 🌍 API Thunks (Banner)
// ----------------------------------
export const fetchBanners = createApiThunk("fetchBanners", {
  method: "get",
  url: "/banner",
});

export const fetchBannerById = createApiThunk("fetchBannerById", {
  method: "get",
  url: "/banner/:id",
});

export const createBanner = createApiThunk("createBanner", {
  method: "post",
  url: "/banner",
  isMultipart: true, // for images upload
});

export const updateBanner = createApiThunk("updateBanner", {
  method: "put",
  url: "/banner/:id",
  isMultipart: true,
});

export const deleteBanner = createApiThunk("deleteBanner", {
  method: "delete",
  url: "/banner/:id",
});

// ----------------------------------
// 🗂️ Slice
// ----------------------------------
const bannerSlice = createSlice({
  name: "banners",
  initialState: {
    list: [],
    selected: null,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    const thunks = [
      fetchBanners,
      fetchBannerById,
      createBanner,
      updateBanner,
      deleteBanner,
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
            case "fetchBanners":
              state.list = action.payload.data;
              break;

            case "fetchBannerById":
              state.selected = action.payload.data || null;
              break;

            case "createBanner":
              state.list.unshift(action.payload.data); // add new banner on top
              break;

            case "updateBanner": {
              const updated = action.payload.data;
              state.list = state.list.map((b) =>
                b._id === updated._id ? updated : b
              );
              break;
            }

            case "deleteBanner": {
              const deletedId = action.meta.arg.id;
              state.list = state.list.filter((b) => b._id !== deletedId);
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

export default bannerSlice.reducer;
