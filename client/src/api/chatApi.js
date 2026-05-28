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

/* GET */

export const getMessages =
  async () => {

    const response =
      await API.get("/chat");

    return response.data;
};

/* SEND */

export const sendMessage =
  async (message) => {

    const response =
      await API.post(
        "/chat",
        { message }
      );

    return response.data;
};