import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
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

/* SAVE LOCATION */

export const saveLocation =
  async (locationData) => {

    const response =
      await API.post(
        "/location",
        locationData
      );

    return response.data;
};

/* GET MY LOCATION */

export const getMyLocation =
  async () => {

    const response =
      await API.get("/location/me");

    return response.data;
};