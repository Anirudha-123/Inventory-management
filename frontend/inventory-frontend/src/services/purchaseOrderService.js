import API from "./api";

export const getPurchaseOrders = () =>
  API.get("/purchase-orders");

export const createPurchaseOrder = (data) =>
  API.post("/purchase-orders", data);

export const sendPurchaseOrder = (id) =>
  API.put(`/purchase-orders/${id}/send`);

export const acceptPurchaseOrder = (id) =>
  API.put(`/purchase-orders/${id}/accept`);

export const rejectPurchaseOrder = (id) =>
  API.put(`/purchase-orders/${id}/reject`);

export const receivePurchaseOrder = (id) =>
  API.put(`/purchase-orders/${id}/receive`);


export const updatePurchaseOrder = (id, data) =>
  API.put(`/purchase-orders/${id}`, data);