import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

/* ADD TOKEN */

API.interceptors.request.use((req) => {

  const token =
    localStorage.getItem("token");

  if (token) {

    req.headers.Authorization =
      `Bearer ${token}`;
  }

  return req;
});

/* REGISTER */

export const registerUser = async (userData) => {

  const response =
    await API.post("/auth/register", userData);

  return response.data;
};

/* LOGIN */

export const loginUser = async (userData) => {

  const response =
    await API.post("/auth/login", userData);

  return response.data;
};

/* PROFILE */

export const getProfile = async () => {

  const response =
    await API.get("/users/profile");

  return response.data;
};