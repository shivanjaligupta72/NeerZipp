import axios from "axios";

const API = "http://localhost:5000/users";

export const registerUser = (userData) => {
  return axios.post(`${API}/register`, userData);
};

export const loginUser = (loginData) => {
  return axios.post(`${API}/login`, loginData);
};