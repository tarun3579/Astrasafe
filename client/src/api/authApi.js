import axios from "axios";

/* DEBUG */

console.log(
  "API URL =",
  import.meta.env.VITE_API_URL
);

/* AXIOS INSTANCE */

const API = axios.create({

  baseURL:
    import.meta.env.VITE_API_URL,

});

/* ADD TOKEN */

API.interceptors.request.use(

  (req) => {

    const token =
      localStorage.getItem(
        "token"
      );

    if (token) {

      req.headers.Authorization =
        `Bearer ${token}`;

    }

    return req;

  }

);

/* REGISTER */

export const registerUser =
  async (userData) => {

    const response =
      await API.post(

        "/auth/register",

        userData

      );

    return response.data;

  };

/* LOGIN */

export const loginUser =
  async (userData) => {

    const response =
      await API.post(

        "/auth/login",

        userData

      );

    return response.data;

  };

/* PROFILE */

export const getProfile =
  async () => {

    const response =
      await API.get(

        "/users/profile"

      );

    return response.data;

  };

/* SEND MOBILE OTP */

export const sendMobileOTP =
  async (mobile) => {

    const response =
      await API.post(

        "/otp/send",

        {

          mobile,

        }

      );

    return response.data;

  };

/* VERIFY MOBILE OTP */

export const verifyMobileOTP =
  async (

    userId,

    mobile,

    code

  ) => {

    const response =
      await API.post(

        "/otp/verify",

        {

          userId,

          mobile,

          code,

        }

      );

    return response.data;

  };

export default API;