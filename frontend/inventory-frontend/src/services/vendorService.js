import API from "./api";

export const getVendors = () =>
  API.get("/vendors");

export const createVendor = (data) =>
  API.post("/vendors", data);

export const updateVendor = (id, data) =>
  API.put(`/vendors/${id}`, data);

export const deleteVendor = (id) =>
  API.delete(`/vendors/${id}`);