import { createSlice } from "@reduxjs/toolkit";
import { createApiThunk } from "../genericThunk";

/* ----------------------------------
🌍 API THUNKS
---------------------------------- */

// save / update design
export const saveDesign = createApiThunk("saveDesign", {
  method: "post",
  url: "/nfc-designs/save",
  isMultipart: true,
  requireAuth:true
});

// get design by id (for edit page)
export const fetchDesignById = createApiThunk("fetchDesignById", {
  method: "get",
  url: "/nfc-designs/:id",
  requireAuth:true
});

// get user designs
export const fetchMyDesigns = createApiThunk("fetchMyDesigns", {
  method: "get",
  url: "/nfc-designs/all",
  requireAuth:true
});

// delete design
export const deleteDesign = createApiThunk("deleteDesign", {
  method: "delete",
  url: "/nfc-designs/:id",
  requireAuth:true
});
// update design
export const updateDesign = createApiThunk("updateDesign", {
  method: "put",
  url: "/nfc-designs/:id",
  isMultipart: true,
  requireAuth:true
});
/* ----------------------------------
🗂️ SLICE
---------------------------------- */

const nfcDesignSlice = createSlice({
  name: "nfcDesign",

  initialState: {
    list: [],
    selected: null,
    loading: false,
    error: null,
  },

  reducers: {
    clearSelectedDesign: (state) => {
      state.selected = null;
    },
  },

  extraReducers: (builder) => {
    const thunks = [
      saveDesign,
      fetchDesignById,
      fetchMyDesigns,
      deleteDesign,
      updateDesign,
    ];

    thunks.forEach((thunk) => {
      builder

        /* LOADING */

        .addCase(thunk.pending, (state) => {
          state.loading = true;
          state.error = null;
        })

        /* SUCCESS */

        .addCase(thunk.fulfilled, (state, action) => {
          state.loading = false;

          const type = thunk.typePrefix.split("/")[0];

          switch (type) {
            /* SAVE DESIGN */

            case "saveDesign": {
              const design = action.payload.design;

              const index = state.list.findIndex((d) => d._id === design._id);

              if (index >= 0) {
                state.list[index] = design;
              } else {
                state.list.unshift(design);
              }

              state.selected = design;

              break;
            }

            /* GET DESIGN BY ID */

            case "fetchDesignById":
              state.selected = action.payload.design || null;
              break;

            /* GET USER DESIGNS */

            case "fetchMyDesigns":
              state.list = action.payload.designs || [];
              break;

            /* DELETE DESIGN */
            case "updateDesign": {
              const updated = action.payload.design;

              state.list = state.list.map((d) =>
                d._id === updated._id ? updated : d,
              );

              if (state.selected?._id === updated._id) {
                state.selected = updated;
              }

              break;
            }

            case "deleteDesign": {
              const deletedId = action.meta.arg.id;

              state.list = state.list.filter((d) => d._id !== deletedId);

              if (state.selected?._id === deletedId) {
                state.selected = null;
              }

              break;
            }

            default:
              break;
          }
        })

        /* ERROR */

        .addCase(thunk.rejected, (state, action) => {
          state.loading = false;
          state.error = action.payload || "Something went wrong";
        });
    });
  },
});

export const { clearSelectedDesign } = nfcDesignSlice.actions;

export default nfcDesignSlice.reducer;
