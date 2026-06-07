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

/* START */

export const startJourney =
  async () => {

    const response =
      await API.post(
        "/journey/start"
      );

    return response.data;
};

/* UPDATE */

export const updateJourney =
  async (id, location) => {

    const response =
      await API.put(

        `/journey/${id}/location`,

        location

      );

    return response.data;
};

/* STOP */

export const stopJourney =
  async (id) => {

    const response =
      await API.put(
        `/journey/${id}/stop`
      );

    return response.data;
};
/* GET JOURNEYS */

export const getJourneys =
  async () => {

    const response =
      await API.get("/journey");

    return response.data;
};