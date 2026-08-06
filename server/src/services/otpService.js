import twilio from "twilio";

console.log("=================================");
console.log("TWILIO CONFIG");
console.log("ACCOUNT SID:", process.env.TWILIO_ACCOUNT_SID);
console.log(
  "AUTH TOKEN:",
  process.env.TWILIO_AUTH_TOKEN ? "Loaded" : "Missing"
);
console.log(
  "VERIFY SERVICE SID:",
  process.env.VERIFY_SERVICE_SID
);
console.log("=================================");

const client = twilio(

  process.env.TWILIO_ACCOUNT_SID,

  process.env.TWILIO_AUTH_TOKEN

);

/* SEND OTP */

export const sendOTP = async (phoneNumber) => {

  try {

    console.log("=================================");
    console.log("SEND OTP FUNCTION CALLED");
    console.log("PHONE NUMBER:", phoneNumber);
    console.log(
      "VERIFY SERVICE SID:",
      process.env.VERIFY_SERVICE_SID
    );

    const response = await client.verify.v2

      .services(
        process.env.VERIFY_SERVICE_SID
      )

      .verifications.create({

        to: phoneNumber,

        channel: "sms",

      });

    console.log("OTP SENT SUCCESSFULLY");
    console.log(response);
    console.log("=================================");

    return response;

  } catch (error) {

    console.log("=================================");
    console.error("TWILIO SEND OTP ERROR");

    console.error("Message:", error.message);
    console.error("Code:", error.code);
    console.error("Status:", error.status);
    console.error("More Info:", error.moreInfo);

    console.error(error);

    console.log("=================================");

    throw error;

  }

};

/* VERIFY OTP */

export const verifyOTP = async (

  phoneNumber,

  code

) => {

  try {

    console.log("=================================");
    console.log("VERIFY OTP FUNCTION CALLED");
    console.log("PHONE:", phoneNumber);
    console.log("CODE:", code);

    const response = await client.verify.v2

      .services(
        process.env.VERIFY_SERVICE_SID
      )

      .verificationChecks.create({

        to: phoneNumber,

        code,

      });

    console.log("VERIFY RESPONSE");
    console.log(response);
    console.log("=================================");

    return response;

  } catch (error) {

    console.log("=================================");
    console.error("TWILIO VERIFY OTP ERROR");

    console.error("Message:", error.message);
    console.error("Code:", error.code);
    console.error("Status:", error.status);
    console.error("More Info:", error.moreInfo);

    console.error(error);

    console.log("=================================");

    throw error;

  }

};