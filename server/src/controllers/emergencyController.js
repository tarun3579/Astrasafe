import Emergency from "../models/Emergency.js";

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

    } catch (error) {

      res.status(500).json({
        message: error.message,
      });

    }

};