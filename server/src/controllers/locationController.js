import Location from "../models/Location.js";

/* SAVE LOCATION */

export const saveLocation =
  async (req, res) => {

    try {

      const {
        latitude,
        longitude,
      } = req.body;

      const location =
        await Location.create({

          user: req.user._id,

          latitude,
          longitude,

        });

      res.status(201).json({

        message:
          "Location saved successfully",

        location,

      });

    } catch (error) {

      res.status(500).json({
        message: error.message,
      });

    }

};

/* GET MY LATEST LOCATION */

export const getMyLocation =
  async (req, res) => {

    try {

      const location =
        await Location.findOne({

          user: req.user._id,

        }).sort({ createdAt: -1 });

      res.status(200).json(location);

    } catch (error) {

      res.status(500).json({
        message: error.message,
      });

    }

};