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

/* GET */

export const getNotifications =
  async () => {

    const response =
      await API.get("/notifications");

    return response.data;
};

/* MARK READ */

export const markAsRead =
  async (id) => {

    const response =
      await API.put(
        `/notifications/${id}/read`
      );

    return response.data;
};