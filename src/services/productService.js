import axios from "axios";

const API = "http://localhost:5000/products";

export const getAllProducts = () => {
  return axios.get(API);
};