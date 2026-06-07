import {

  useState,

} from "react";

import {

  useLocation,

  useNavigate,

} from "react-router-dom";

import {

  sendMobileOTP,

  verifyMobileOTP,

} from "../../api/authApi";

function VerifyMobile() {

  const [otp, setOtp] =
    useState("");

  const navigate =
    useNavigate();

  const location =
    useLocation();

  const {

    userId,

    mobile,

  } = location.state || {};

  async function handleSendOTP() {

    try {

      await sendMobileOTP(
        mobile
      );

      alert(
        "OTP sent successfully"
      );

    } catch (error) {

      alert(
        "Failed to send OTP"
      );

    }

  }

  async function handleVerify() {

    try {

      await verifyMobileOTP(

        userId,

        mobile,

        otp

      );

      alert(
        "Mobile verified successfully"
      );

      navigate(
        "/login"
      );

    } catch (error) {

      alert(

        error.response?.data?.message ||

        "Invalid OTP"

      );

    }

  }

  return (

    <div className="auth-container">

      <div className="auth-form-section">

        <div className="modern-auth-form">

          <h2>
            Mobile Verification
          </h2>

          <p>

            Verify your mobile number

          </p>

          <button

            className="auth-btn"

            onClick={handleSendOTP}

          >

            Send OTP

          </button>

          <div className="input-group">

            <label>

              Enter OTP

            </label>

            <input

              type="text"

              value={otp}

              onChange={(e) =>

                setOtp(
                  e.target.value
                )

              }

            />

          </div>

          <button

            className="auth-btn"

            onClick={handleVerify}

          >

            Verify OTP

          </button>

        </div>

      </div>

    </div>

  );

}

export default VerifyMobile;