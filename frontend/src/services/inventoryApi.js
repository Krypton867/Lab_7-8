import axios from "axios";

const API = "http://localhost:3000";

export const getInventory = () => axios.get(`${API}/inventory`);
export const getItem = (id) => axios.get(`${API}/inventory/${id}`);

export const createItem = (data) =>
  axios.post(`${API}/register`, data);

export const updateItem = (id, data) =>
  axios.put(`${API}/inventory/${id}`, data);

export const updatePhoto = (id, data) =>
  axios.put(`${API}/inventory/${id}/photo`, data);

export const deleteItem = (id) =>
  axios.delete(`${API}/inventory/${id}`);