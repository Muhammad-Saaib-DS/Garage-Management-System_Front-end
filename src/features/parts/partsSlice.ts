import { createCrudSlice } from "../../app/createCrudSlice";
import type { Part } from "../../types";

export const {
  slice: partsSlice,
  fetchAll: fetchParts,
  createItem: createPart,
  updateItem: updatePart,
  deleteItem: deletePart,
} = createCrudSlice<Part>("parts", "parts", "part_id");

export default partsSlice.reducer;