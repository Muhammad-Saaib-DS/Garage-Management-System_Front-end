import { createAsyncThunk } from "@reduxjs/toolkit";
import apiClient from "../../api/apiClient";
import { createCrudSlice } from "../../app/createCrudSlice";
import type { Employee } from "../../types";

export const {
  slice: employeesSlice,
  fetchAll: fetchEmployees,
  createItem: createEmployee,
  updateItem: updateEmployee,
  deleteItem: deleteEmployee,
} = createCrudSlice<Employee>("employees", "employees", "employee_id");

export const setEmployeeCredentials = createAsyncThunk(
  "employees/setCredentials",
  async (
    { id, username, password }: { id: number; username: string; password: string },
    { rejectWithValue }
  ) => {
    try {
      const res = await apiClient.patch(`/employees/${id}/credentials`, { username, password });
      return res.data as { employee_id: number; username: string; message: string };
    } catch (err: any) {
      return rejectWithValue(err?.response?.data?.message || "Failed to set credentials");
    }
  }
);

export default employeesSlice.reducer;