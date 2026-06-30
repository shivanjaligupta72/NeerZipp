import axios from "axios";

const API = "http://localhost:5000/cart";

// Token
const getToken = () => {
  return localStorage.getItem("token");
};

// Add To Cart
export const addToCart = (data) => {
  return axios.post(API, data, {
    headers: {
      Authorization: getToken(),
    },
  });
};

// Get Logged-in User Cart
export const getCart = (userId) => {
  return axios.get(`${API}/${userId}`, {
    headers: {
      Authorization: getToken(),
    },
  });
};

// Delete Single Cart Item
export const deleteCart = (id) => {
  return axios.delete(`${API}/${id}`, {
    headers: {
      Authorization: getToken(),
    },
  });
};

// Clear Cart
export const clearCart = (userId) => {
  return axios.delete(`${API}/clear/${userId}`, {
    headers: {
      Authorization: getToken(),
    },
  });
};