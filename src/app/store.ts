import { configureStore } from "@reduxjs/toolkit";
import ownersReducer from "../features/owners/ownersSlice";
import employeesReducer from "../features/employees/employeesSlice";
import vehiclesReducer from "../features/vehicles/vehiclesSlice";
import partsReducer from "../features/parts/partsSlice";
import servicesReducer from "../features/services/servicesSlice";
import servicePartsReducer from "../features/serviceParts/servicePartsSlice";
import serviceRequestsReducer from "../features/serviceRequests/serviceRequestsSlice";
import authReducer from "../features/auth/authSlice";
import statsReducer from "../features/stats/statsSlice";
import analyticsReducer from "../features/analytics/analyticsSlice";

export const store = configureStore({
  reducer: {
    owners: ownersReducer,
    employees: employeesReducer,
    vehicles: vehiclesReducer,
    parts: partsReducer,
    services: servicesReducer,
    serviceParts: servicePartsReducer,
    serviceRequests: serviceRequestsReducer,
    auth: authReducer,
    stats: statsReducer,
    analytics: analyticsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;