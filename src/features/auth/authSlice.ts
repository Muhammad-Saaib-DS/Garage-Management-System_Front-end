import { createSlice, createAsyncThunk, type PayloadAction } from "@reduxjs/toolkit";
import apiClient from "../../api/apiClient";

export type Role = "Admin" | "Employee";

interface AuthState {
  token: string | null;
  username: string | null;
  role: Role | null;
  status: "idle" | "loading" | "failed";
  error: string | null;
}

const initialState: AuthState = {
  token: localStorage.getItem("gms_token"),
  username: localStorage.getItem("gms_username"),
  role: localStorage.getItem("gms_role") as Role | null,
  status: "idle",
  error: null,
};

export const login = createAsyncThunk(
  "auth/login",
  async (credentials: { username: string; password: string }, { rejectWithValue }) => {
    try {
      const res = await apiClient.post("/auth/login", credentials);
      return res.data as { token: string; username: string; role: Role };
    } catch (err: any) {
      return rejectWithValue(err?.response?.data?.message || "Login failed");
    }
  }
);

export const logout = createAsyncThunk("auth/logout", async () => {
  try {
    await apiClient.post("/auth/logout");
  } catch {
    // clear local state regardless of whether the network call succeeds
  }
});

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action: PayloadAction<{ token: string; username: string; role: Role }>) => {
        state.status = "idle";
        state.token = action.payload.token;
        state.username = action.payload.username;
        state.role = action.payload.role;
        localStorage.setItem("gms_token", action.payload.token);
        localStorage.setItem("gms_username", action.payload.username);
        localStorage.setItem("gms_role", action.payload.role);
      })
      .addCase(login.rejected, (state, action) => {
        state.status = "failed";
        state.error = (action.payload as string) || "Login failed";
      })
      .addCase(logout.fulfilled, (state) => {
        state.token = null;
        state.username = null;
        state.role = null;
        localStorage.removeItem("gms_token");
        localStorage.removeItem("gms_username");
        localStorage.removeItem("gms_role");
      });
  },
});

export default authSlice.reducer;