import twilio from "twilio";

const client = twilio(

  process.env.TWILIO_ACCOUNT_SID,

  process.env.TWILIO_AUTH_TOKEN

);

/* SEND OTP */

export const sendOTP =
  async (phoneNumber) => {

    return await client.verify.v2

      .services(
        process.env.VERIFY_SERVICE_SID
      )

      .verifications.create({

        to: phoneNumber,

        channel: "sms",

      });

  };

/* VERIFY OTP */

export const verifyOTP =
  async (

    phoneNumber,

    code

  ) => {

    return await client.verify.v2

      .services(
        process.env.VERIFY_SERVICE_SID
      )

      .verificationChecks.create({

        to: phoneNumber,

        code,

      });

  };