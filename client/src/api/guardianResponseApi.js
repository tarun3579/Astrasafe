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

/* CREATE */

export const createGuardianResponse =
  async (guardianName) => {

    const response =
      await API.post(

        "/guardian-responses",

        { guardianName }

      );

    return response.data;
};

/* GET */

export const getGuardianResponses =
  async () => {

    const response =
      await API.get(
        "/guardian-responses"
      );

    return response.data;
};

/* ACKNOWLEDGE */

export const acknowledgeGuardian =
  async (id) => {

    const response =
      await API.put(

        `/guardian-responses/${id}`

      );

    return response.data;
};