import { useState } from "react";
import { registerUser } from "../../api/authApi";
import { useNavigate } from "react-router-dom";

function Register() {

  const [formData, setFormData] = useState({

    fullName: "",
    email: "",
    mobile: "",
    password: "",

  });

  const navigate =
    useNavigate();

  function handleChange(event) {

    const { name, value } =
      event.target;

    setFormData({

      ...formData,

      [name]: value,

    });

  }

  async function handleSubmit(event) {

    event.preventDefault();

    try {

      await registerUser(
        formData
      );

      alert(
        "Verification email sent. Please check your inbox before logging in."
      );

      navigate(
        "/login"
      );

    } catch (error) {

      alert(

        error.response?.data?.message ||

        "Registration failed"

      );

    }

  }

  return (

    <div className="auth-container">

      {/* LEFT SIDE */}

      <div className="auth-image-section">

        <div className="auth-left-content">

          <h1>
            Astra<span>Safe</span>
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

          onSubmit={handleSubmit}

        >

          <h2>
            Create Account
          </h2>

          <p className="auth-subtitle">

            Register for secure protection

          </p>

          <div className="input-group">

            <label>
              Full Name
            </label>

            <input

              type="text"

              name="fullName"

              placeholder="Enter full name"

              value={formData.fullName}

              onChange={handleChange}

              required

            />

          </div>

          <div className="input-group">

            <label>
              Email Address
            </label>

            <input

              type="email"

              name="email"

              placeholder="Enter email"

              value={formData.email}

              onChange={handleChange}

              required

            />

          </div>

          <div className="input-group">

            <label>
              Mobile Number
            </label>

            <input

              type="text"

              name="mobile"

              placeholder="Enter mobile number"

              value={formData.mobile}

              onChange={handleChange}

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

              placeholder="Create password"

              value={formData.password}

              onChange={handleChange}

              required

            />

          </div>

          <button
            type="submit"
            className="auth-btn"
          >

            Register

          </button>

        </form>

      </div>

    </div>

  );

}

export default Register;