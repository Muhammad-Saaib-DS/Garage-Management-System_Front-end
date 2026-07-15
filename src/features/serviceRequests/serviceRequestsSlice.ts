import { createCrudSlice } from "../../app/createCrudSlice";
import type { ServiceRequest } from "../../types";

export const {
  slice: serviceRequestsSlice,
  fetchAll: fetchServiceRequests,
  createItem: createServiceRequest,
  updateItem: updateServiceRequest,
  deleteItem: deleteServiceRequest,
} = createCrudSlice<ServiceRequest>("serviceRequests", "service-requests", "request_id");

export default serviceRequestsSlice.reducer;