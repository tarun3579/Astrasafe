import User from "../models/User.js";

import {

  sendOTP,

  verifyOTP,

} from "../services/otpService.js";

/* SEND OTP */

export const sendMobileOTP =
  async (req, res) => {

    try {

      const {

        mobile,

      } = req.body;

      let phone =
        mobile;

      if (
        !phone.startsWith("+")
      ) {

        phone =
          `+91${phone}`;

      }

      await sendOTP(
        phone
      );

      res.status(200).json({

        message:
          "OTP sent successfully",

      });

    } catch (error) {

      res.status(500).json({

        message:
          error.message,

      });

    }

  };

/* VERIFY OTP */

export const verifyMobileOTP =
  async (req, res) => {

    try {

      const {

        userId,

        mobile,

        code,

      } = req.body;

      let phone =
        mobile;

      if (
        !phone.startsWith("+")
      ) {

        phone =
          `+91${phone}`;

      }

      const result =
        await verifyOTP(

          phone,

          code

        );

      if (
        result.status !==
        "approved"
      ) {

        return res.status(400).json({

          message:
            "Invalid OTP",

        });

      }

      await User.findByIdAndUpdate(

        userId,

        {

          mobileVerified:
            true,

        }

      );

      res.status(200).json({

        message:
          "Mobile verified successfully",

      });

    } catch (error) {

      res.status(500).json({

        message:
          error.message,

      });

    }

  };