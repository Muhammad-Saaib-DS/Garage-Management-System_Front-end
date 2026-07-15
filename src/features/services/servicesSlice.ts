import { createCrudSlice } from "../../app/createCrudSlice";
import type { Service } from "../../types";

export const {
  slice: servicesSlice,
  fetchAll: fetchServices,
  createItem: createService,
  updateItem: updateService,
  deleteItem: deleteService,
} = createCrudSlice<Service>("services", "services", "service_id");

export default servicesSlice.reducer;