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

/* ADD CONTACT */

export const addContact =
  async (contactData) => {

    const response =
      await API.post(
        "/contacts",
        contactData
      );

    return response.data;
};

/* GET CONTACTS */

export const getContacts =
  async () => {

    const response =
      await API.get("/contacts");

    return response.data;
};

/* DELETE CONTACT */

export const deleteContact =
  async (id) => {

    const response =
      await API.delete(
        `/contacts/${id}`
      );

    return response.data;
};