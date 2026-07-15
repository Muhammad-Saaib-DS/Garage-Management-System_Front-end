import { createCrudSlice } from "../../app/createCrudSlice";
import type { Owner } from "../../types";

export const {
  slice: ownersSlice,
  fetchAll: fetchOwners,
  createItem: createOwner,
  updateItem: updateOwner,
  deleteItem: deleteOwner,
} = createCrudSlice<Owner>("owners", "owners", "owner_id");

export default ownersSlice.reducer;