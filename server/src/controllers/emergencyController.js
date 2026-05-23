import Emergency from "../models/Emergency.js";
import { createNotification, } from "./notificationController.js";
import { createGuardianAlerts, } from "./guardianAlertController.js";
export const createEmergency =
  async (req, res) => {

    try {

      const emergency =
        await Emergency.create({

          user: req.user._id,

          message:
            "Emergency SOS Activated",

        });

      res.status(201).json({

        message:
          "Emergency alert created",

        emergency,

      });
      /* CREATE NOTIFICATION */

      await createNotification(

        req.user._id,

        "Emergency SOS Activated",

        "Your emergency SOS alert has been triggered.",

        "emergency"

      );
      /* GUARDIAN ALERTS */

      await createGuardianAlerts(

        req.user._id,

        emergency._id

      );
    }
    catch (error) {

      res.status(500).json({
        message: error.message,
      });

    }

  };