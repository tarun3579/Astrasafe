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

/* GET INCIDENTS */

export const getIncidents =
  async () => {

    const response =
      await API.get("/incidents");

    return response.data;
};