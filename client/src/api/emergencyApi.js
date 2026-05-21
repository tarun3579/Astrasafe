import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

/* TOKEN */

API.interceptors.request.use((req) => {

  const token =
    localStorage.getItem("token");

  if (token) {

    req.headers.Authorization =
      `Bearer ${token}`;
  }

  return req;
});

/* CREATE SOS */

export const createSOS =
  async () => {

    const response =
      await API.post("/emergency/sos");

    return response.data;
};