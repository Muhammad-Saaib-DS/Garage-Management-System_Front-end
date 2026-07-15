import { createSlice, createAsyncThunk, type PayloadAction } from "@reduxjs/toolkit";
import apiClient from "../../api/apiClient";
import type { ServicePart } from "../../types";

interface ServicePartsState {
  items: ServicePart[];
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

const initialState: ServicePartsState = {
  items: [],
  status: "idle",
  error: null,
};

export const fetchServiceParts = createAsyncThunk("serviceParts/fetchAll", async () => {
  const res = await apiClient.get("/service-parts");
  return res.data as ServicePart[];
});

export const createServicePart = createAsyncThunk(
  "serviceParts/create",
  async (payload: Partial<ServicePart>) => {
    const res = await apiClient.post("/service-parts", payload);
    return res.data as ServicePart;
  }
);

export const updateServicePart = createAsyncThunk(
  "serviceParts/update",
  async ({
    serviceId,
    partId,
    payload,
  }: {
    serviceId: number;
    partId: number;
    payload: Partial<ServicePart>;
  }) => {
    const res = await apiClient.put(`/service-parts/${serviceId}/${partId}`, payload);
    return res.data as ServicePart;
  }
);

export const deleteServicePart = createAsyncThunk(
  "serviceParts/delete",
  async ({ serviceId, partId }: { serviceId: number; partId: number }) => {
    await apiClient.delete(`/service-parts/${serviceId}/${partId}`);
    return { serviceId, partId };
  }
);

const servicePartsSlice = createSlice({
  name: "serviceParts",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchServiceParts.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchServiceParts.fulfilled, (state, action: PayloadAction<ServicePart[]>) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchServiceParts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message || "Failed to load data";
      })
      .addCase(createServicePart.fulfilled, (state, action: PayloadAction<ServicePart>) => {
        state.items.push(action.payload);
      })
      .addCase(updateServicePart.fulfilled, (state, action: PayloadAction<ServicePart>) => {
        const index = state.items.findIndex(
          (item) =>
            item.service_id === action.payload.service_id &&
            item.part_id === action.payload.part_id
        );
        if (index !== -1) state.items[index] = action.payload;
      })
      .addCase(deleteServicePart.fulfilled, (state, action) => {
        state.items = state.items.filter(
          (item) =>
            !(
              item.service_id === action.payload.serviceId &&
              item.part_id === action.payload.partId
            )
        );
      });
  },
});

export default servicePartsSlice.reducer;