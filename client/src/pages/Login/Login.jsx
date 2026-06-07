import { useState } from "react";

import { loginUser }
from "../../api/authApi";

import { useAuth }
from "../../context/AuthContext";

import {
  useNavigate,
} from "react-router-dom";

function Login() {

  const [formData, setFormData] =
    useState({

      email: "",
      password: "",

    });

  const { login } =
    useAuth();

  const navigate =
    useNavigate();

  function handleChange(event) {

    const {

      name,

      value,

    } = event.target;

    setFormData({

      ...formData,

      [name]: value,

    });

  }

  async function handleSubmit(event) {

    event.preventDefault();

    try {

      const data =
        await loginUser(
          formData
        );

      login(data);

      alert(
        "Login successful"
      );

      navigate(
        "/dashboard"
      );

    } catch (error) {

      if (

        error.response?.data
          ?.mobileVerificationRequired

      ) {

        navigate(

          "/verify-mobile",

          {

            state: {

              userId:
                error.response
                  .data
                  .userId,

              mobile:
                error.response
                  .data
                  .mobile,

            },

          }

        );

        return;

      }

      alert(

        error.response?.data
          ?.message ||

        "Login failed"

      );

    }

  }

  return (

    <div className="auth-container">

      {/* LEFT SIDE */}

      <div className="auth-image-section">

        <div className="auth-left-content">

          <h1>

            Astra
            <span>
              Safe
            </span>

          </h1>

          <h2>

            Smart AI Protection System

          </h2>

          <p>

            Empowering communities with
            real-time intelligence,
            instant alerts,
            and AI-driven protection
            for a safer tomorrow.

          </p>

          <div className="auth-features">

            <div className="feature-item">

              Real-Time Protection

            </div>

            <div className="feature-item">

              Instant Alerts

            </div>

            <div className="feature-item">

              AI Threat Detection

            </div>

          </div>

        </div>

      </div>

      {/* RIGHT SIDE */}

      <div className="auth-form-section">

        <form

          className="modern-auth-form"

          onSubmit={
            handleSubmit
          }

        >

          <h2>
            Secure Login
          </h2>

          <p className="auth-subtitle">

            Access your safety dashboard

          </p>

          <div className="input-group">

            <label>
              Email Address
            </label>

            <input

              type="email"

              name="email"

              placeholder="Enter email"

              value={
                formData.email
              }

              onChange={
                handleChange
              }

              required

            />

          </div>

          <div className="input-group">

            <label>
              Password
            </label>

            <input

              type="password"

              name="password"

              placeholder="Enter password"

              value={
                formData.password
              }

              onChange={
                handleChange
              }

              required

            />

          </div>

          <button

            type="submit"

            className="auth-btn"

          >

            Login

          </button>

        </form>

      </div>

    </div>

  );

}

export default Login;