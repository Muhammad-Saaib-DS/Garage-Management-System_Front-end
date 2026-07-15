import apiClient from "./apiClient";

/**
 * Creates a standard set of CRUD calls for a given REST resource.
 * e.g. createCrudApi<Owner>("owners") gives you getAll/getOne/create/update/remove
 * that all hit /api/owners under the hood.
 */
export function createCrudApi<T>(resource: string) {
  return {
    getAll: async (): Promise<T[]> => {
      const res = await apiClient.get(`/${resource}`);
      return res.data;
    },
    getOne: async (id: number | string): Promise<T> => {
      const res = await apiClient.get(`/${resource}/${id}`);
      return res.data;
    },
    create: async (payload: Partial<T>): Promise<T> => {
      const res = await apiClient.post(`/${resource}`, payload);
      return res.data;
    },
    update: async (id: number | string, payload: Partial<T>): Promise<T> => {
      const res = await apiClient.put(`/${resource}/${id}`, payload);
      return res.data;
    },
    remove: async (id: number | string): Promise<void> => {
      await apiClient.delete(`/${resource}/${id}`);
    },
  };
}