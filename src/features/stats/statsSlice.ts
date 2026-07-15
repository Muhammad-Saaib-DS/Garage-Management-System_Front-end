import { createSlice, createAsyncThunk, type PayloadAction } from "@reduxjs/toolkit";
import apiClient from "../../api/apiClient";
import type { DashboardStats } from "../../types";

interface StatsState {
  data: DashboardStats | null;
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
  lastUpdated: number | null;
}

const initialState: StatsState = {
  data: null,
  status: "idle",
  error: null,
  lastUpdated: null,
};

export const fetchDashboardStats = createAsyncThunk("stats/fetchDashboard", async () => {
  const res = await apiClient.get("/stats/dashboard");
  return res.data as DashboardStats;
});

const statsSlice = createSlice({
  name: "stats",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Only show the full loading skeleton on the FIRST load — background
      // auto-refreshes shouldn't blank out numbers the user is looking at.
      .addCase(fetchDashboardStats.pending, (state) => {
        if (!state.data) state.status = "loading";
      })
      .addCase(fetchDashboardStats.fulfilled, (state, action: PayloadAction<DashboardStats>) => {
        state.status = "succeeded";
        state.data = action.payload;
        state.lastUpdated = Date.now();
      })
      .addCase(fetchDashboardStats.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message || "Failed to load dashboard stats";
      });
  },
});

export default statsSlice.reducer;