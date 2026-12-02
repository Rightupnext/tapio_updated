// store/slices/analytics.slice.js

import { createSlice } from "@reduxjs/toolkit";
import { createApiThunk } from "../genericThunk";

// ----------------------------------
// 🌍 API Thunk (Analytics)
// ----------------------------------
export const fetchAnalytics = createApiThunk("fetchAnalytics", {
  method: "get",
  url: "/analytics",
  requireAuth: true,
});

// ----------------------------------
// 🗂️ Slice
// ----------------------------------
const analyticsSlice = createSlice({
  name: "analytics",
  initialState: {
    data: {
      totalUsers: 0,
      totalOrders: 0,
      totalRevenue: 0,
      inventoryValue: 0,

      recentOrders: [],
      topProducts: [],
      lowStockProducts: [],

      salesChart: [],
      categoryWiseSales: [],
    },
    loading: false,
    error: null,
  },

  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(fetchAnalytics.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      // ✅ ONLY ONE fulfilled case
      .addCase(fetchAnalytics.fulfilled, (state, action) => {
        state.loading = false;

        // ✅ FIXED HERE
        const apiData = action.payload;

        if (!apiData) return;

        state.data = {
          totalUsers:
            apiData.summaryCards?.find((c) => c.title === "Total Users")
              ?.value || 0,

          totalOrders:
            apiData.summaryCards?.find((c) => c.title === "Total Orders")
              ?.value || 0,

          totalRevenue:
            apiData.summaryCards?.find((c) => c.title === "Revenue")?.value ||
            0,

          inventoryValue:
            apiData.summaryCards?.find((c) => c.title === "Inventory Value")
              ?.value || 0,

          salesChart: apiData.salesData || [],
          categoryWiseSales: apiData.pieData || [],
          recentOrders: apiData.orders || [],

          topProducts: [],
          lowStockProducts: [],
        };
      })

      .addCase(fetchAnalytics.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to fetch analytics";
      });
  },
});

export default analyticsSlice.reducer;
