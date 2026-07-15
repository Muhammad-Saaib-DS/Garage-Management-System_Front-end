import { createSlice, createAsyncThunk, type PayloadAction } from "@reduxjs/toolkit";
import apiClient from "../../api/apiClient";
import type { AnalyticsData } from "../../types";

interface AnalyticsState {
  data: AnalyticsData | null;
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

const initialState: AnalyticsState = {
  data: null,
  status: "idle",
  error: null,
};

export const fetchAnalytics = createAsyncThunk("analytics/fetchOverview", async () => {
  const res = await apiClient.get("/analytics/overview");
  return res.data as AnalyticsData;
});

const analyticsSlice = createSlice({
  name: "analytics",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAnalytics.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchAnalytics.fulfilled, (state, action: PayloadAction<AnalyticsData>) => {
        state.status = "succeeded";
        state.data = action.payload;
      })
      .addCase(fetchAnalytics.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message || "Failed to load analytics";
      });
  },
});

export default analyticsSlice.reducer;