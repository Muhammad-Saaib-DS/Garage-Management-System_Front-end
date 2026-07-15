import { createSlice, createAsyncThunk, type PayloadAction } from "@reduxjs/toolkit";
import { createCrudApi } from "../api/createCrudApi";

interface CrudState<T> {
  items: T[];
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

/**
 * Builds a full Redux slice (state + thunks + reducer) for a given resource.
 * idField is the primary key name on that entity, e.g. "owner_id".
 */
export function createCrudSlice<T extends Record<string, any>>(
  name: string,
  resource: string,
  idField: keyof T
) {
  const api = createCrudApi<T>(resource);

  const fetchAll = createAsyncThunk(`${name}/fetchAll`, async () => {
    return await api.getAll();
  });

  const createItem = createAsyncThunk(`${name}/create`, async (payload: Partial<T>) => {
    return await api.create(payload);
  });

  const updateItem = createAsyncThunk(
    `${name}/update`,
    async ({ id, payload }: { id: number | string; payload: Partial<T> }) => {
      return await api.update(id, payload);
    }
  );

  const deleteItem = createAsyncThunk(`${name}/delete`, async (id: number | string) => {
    await api.remove(id);
    return id;
  });

  const initialState: CrudState<T> = {
    items: [],
    status: "idle",
    error: null,
  };

  const slice = createSlice({
    name,
    initialState,
    reducers: {},
    extraReducers: (builder) => {
      builder
        .addCase(fetchAll.pending, (state) => {
          state.status = "loading";
        })
        .addCase(fetchAll.fulfilled, (state, action: PayloadAction<T[]>) => {
          state.status = "succeeded";
          state.items = action.payload as any;
        })
        .addCase(fetchAll.rejected, (state, action) => {
          state.status = "failed";
          state.error = action.error.message || "Failed to load data";
        })
        .addCase(createItem.fulfilled, (state, action: PayloadAction<T>) => {
          (state.items as any[]).push(action.payload);
        })
        .addCase(updateItem.fulfilled, (state, action: PayloadAction<T>) => {
          const items = state.items as any[];
          const index = items.findIndex(
            (item) => item[idField] === (action.payload as any)[idField]
          );
          if (index !== -1) items[index] = action.payload;
        })
        .addCase(deleteItem.fulfilled, (state, action: PayloadAction<number | string>) => {
          state.items = (state.items as any[]).filter(
            (item) => item[idField] !== action.payload
          ) as any;
        });
    },
  });

  return { slice, fetchAll, createItem, updateItem, deleteItem };
}