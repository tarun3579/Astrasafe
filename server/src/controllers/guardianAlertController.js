import GuardianAlert
from "../models/GuardianAlert.js";

import Contact
from "../models/Contact.js";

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

      /* CREATE ALERT FOR EACH CONTACT */

      for (const contact of contacts) {

        await GuardianAlert.create({

          user: userId,

          contact: contact._id,

          emergency: emergencyId,

          message:
            `Emergency alert sent to ${contact.name}`,

        });

      }

    } catch (error) {

      console.log(error);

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

        .sort({ createdAt: -1 });

      res.status(200).json(
        alerts
      );

    } catch (error) {

      res.status(500).json({
        message: error.message,
      });

    }

};  