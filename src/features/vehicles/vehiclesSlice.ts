import { createCrudSlice } from "../../app/createCrudSlice";
import type { Vehicle } from "../../types";

export const {
  slice: vehiclesSlice,
  fetchAll: fetchVehicles,
  createItem: createVehicle,
  updateItem: updateVehicle,
  deleteItem: deleteVehicle,
} = createCrudSlice<Vehicle>("vehicles", "vehicles", "vehicle_id");

export default vehiclesSlice.reducer;