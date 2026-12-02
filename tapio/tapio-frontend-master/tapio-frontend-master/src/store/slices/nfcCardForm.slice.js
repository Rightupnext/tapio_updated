import { createSlice } from "@reduxjs/toolkit";
import { createApiThunk } from "../genericThunk";


// CREATE NFC CARD
export const createNFCCard = createApiThunk("createNFCCard", {
  method: "post",
  url: "/nfc-card-form-editor/create",
  isMultipart:true,
  requireAuth:true,
});

// GET NFC CARD BY ROUTE (PUBLIC)
export const fetchNFCCardByRoute = createApiThunk("fetchNFCCardByRoute", {
  method: "get",
  url: "/nfc-card-form-editor/:route",
});

// (Optional) UPDATE NFC CARD
export const updateNFCCard = createApiThunk("updateNFCCard", {
  method: "put",
  url: "/nfc-card-form-editor/:id",
  isMultipart:true,
  requireAuth:true,
});

// (Optional) DELETE NFC CARD
export const deleteNFCCard = createApiThunk("deleteNFCCard", {
  method: "delete",
  url: "/nfc-card-form-editor/:id",
});

// ----------------------------------
// 🗂️ Slice
// ----------------------------------

const nfcCardFormSlice = createSlice({
  name: "nfcCardForm",
  initialState: {
    list: [],
    selected: null,
    loading: false,
    error: null,
  },
  reducers: {},

  extraReducers: (builder) => {
    const thunks = [
      createNFCCard,
      fetchNFCCardByRoute,
      updateNFCCard,
      deleteNFCCard,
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
            case "createNFCCard":
              state.list.push(action.payload.data);
              break;

            case "fetchNFCCardByRoute":
              state.selected = action.payload.data || null;
              break;

            case "updateNFCCard": {
              const updated = action.payload.data;
              state.list = state.list.map((item) =>
                item._id === updated._id ? updated : item
              );
              break;
            }

            case "deleteNFCCard": {
              const deletedId = action.meta.arg.id;
              state.list = state.list.filter((item) => item._id !== deletedId);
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

export default nfcCardFormSlice.reducer;