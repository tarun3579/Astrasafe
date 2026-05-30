import twilio from "twilio";

export async function sendSMS(

  phoneNumber,
  message

) {

  try {

    const client = twilio(

      process.env.TWILIO_ACCOUNT_SID,

      process.env.TWILIO_AUTH_TOKEN

    );

    const response =

      await client.messages.create({

        body: message,

        from:
          process.env.TWILIO_PHONE,

        to: phoneNumber,

      });

    return response;

  } catch (error) {

    console.log(error);

    throw error;

  }

}