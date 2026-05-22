import Journey from "../models/Journey.js";

/* START JOURNEY */

export const startJourney =
  async (req, res) => {

    try {

      const journey =
        await Journey.create({

          user: req.user._id,

          status: "active",

          locations: [],

        });

      res.status(201).json({

        message:
          "Journey started",

        journey,

      });

    } catch (error) {

      res.status(500).json({
        message: error.message,
      });

    }

};

/* UPDATE JOURNEY */

export const updateJourney =
  async (req, res) => {

    try {

      const {
        latitude,
        longitude,
      } = req.body;

      const journey =
        await Journey.findById(
          req.params.id
        );

      if (!journey) {

        return res.status(404).json({
          message: "Journey not found",
        });

      }

      journey.locations.push({

        latitude,
        longitude,

      });

      await journey.save();

      res.status(200).json({

        message:
          "Journey updated",

      });

    } catch (error) {

      res.status(500).json({
        message: error.message,
      });

    }

};

/* STOP JOURNEY */

export const stopJourney =
  async (req, res) => {

    try {

      const journey =
        await Journey.findById(
          req.params.id
        );

      if (!journey) {

        return res.status(404).json({
          message: "Journey not found",
        });

      }

      journey.status = "completed";

      journey.endedAt = new Date();

      await journey.save();

      res.status(200).json({

        message:
          "Journey ended",

      });

    } catch (error) {

      res.status(500).json({
        message: error.message,
      });

    }

};
/* GET MY JOURNEYS */

export const getJourneys =
  async (req, res) => {

    try {

      const journeys =
        await Journey.find({

          user: req.user._id,

        }).sort({ createdAt: -1 });

      res.status(200).json(
        journeys
      );

    } catch (error) {

      res.status(500).json({
        message: error.message,
      });

    }

};