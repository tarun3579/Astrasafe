import GuardianAlert
from "../models/GuardianAlert.js";

import Contact
from "../models/Contact.js";

import { sendSMS }
from "../services/smsService.js";

/* CREATE ALERTS */

export const createGuardianAlerts =
  async (

    userId,
    emergencyId

  ) => {

    try {

      const contacts =
        await Contact.find({

          user: userId,

        });

      if (
        contacts.length === 0
      ) {

        console.log(
          "No guardian contacts found"
        );

        return;

      }

      for (const contact of contacts) {

        /* SAVE ALERT */

        await GuardianAlert.create({

          user: userId,

          contact: contact._id,

          emergency: emergencyId,

          message:
            `Emergency alert sent to ${contact.name}`,

        });

        /* FORMAT PHONE */

        let formattedPhone =
          contact.phone.trim();

        if (
          !formattedPhone.startsWith("+")
        ) {

          formattedPhone =
            `+91${formattedPhone}`;

        }

        console.log(
          `Sending SMS to: ${formattedPhone}`
        );

        try {

          const response =
            await sendSMS(

              formattedPhone,

              "ASTRASAFE SOS ALERT. Immediate assistance required."

            );

          console.log(
            "Message SID:",
            response.sid
          );

          console.log(
            "Status:",
            response.status
          );

          console.log(
            `SMS sent to ${contact.name}`
          );

        } catch (smsError) {

          console.log(
            `Failed SMS for ${contact.name}`
          );

          console.log(
            "SMS Error:",
            smsError.message
          );

          if (
            smsError.code
          ) {

            console.log(
              "Twilio Error Code:",
              smsError.code
            );

          }

        }

      }

    } catch (error) {

      console.log(
        "Guardian Alert Error:",
        error.message
      );

    }

};

/* GET ALERTS */

export const getGuardianAlerts =
  async (req, res) => {

    try {

      const alerts =
        await GuardianAlert.find({

          user: req.user._id,

        })

        .populate("contact")

        .sort({

          createdAt: -1,

        });

      res.status(200).json(
        alerts
      );

    } catch (error) {

      res.status(500).json({

        message:
          error.message,

      });

    }

};