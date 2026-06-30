import axios from "axios";

const API = "http://localhost:5000/address";

// Add Address
export const addAddress = (data) => {
  return axios.post(API, data);
};

// Get All Addresses
export const getAddress = () => {
  return axios.get(API);
};

// Update Address
export const updateAddress = (id, data) => {
  return axios.put(`${API}/${id}`, data);
};

// Delete Address
export const deleteAddress = (id) => {
  return axios.delete(`${API}/${id}`);
};