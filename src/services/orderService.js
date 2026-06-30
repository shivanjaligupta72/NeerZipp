import axios from "axios";

const API = "http://localhost:5000/order";

//token
const getToken=()=>{
  return localStorage.getItem("token");
}

export const addToOrder = (data) => {

  return axios.post(API, data, {
    headers: {
      Authorization: getToken(),
    },
  });

}

export const getOrder = (userId) => {
  return axios.get(`${API}/${userId}`, {
    headers: {
      Authorization: getToken(),
    },
  });
};

export const deleteOrder = (id) => {
  return axios.delete(`${API}/${id}`, {
    headers: {
      Authorization: getToken(),
    },
  });
};