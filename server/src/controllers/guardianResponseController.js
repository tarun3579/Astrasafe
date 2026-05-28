import GuardianResponse
from "../models/GuardianResponse.js";

/* CREATE */

export const createResponse =
  async (req, res) => {

    try {

      const {

        guardianName,

      } = req.body;

      const response =

        await GuardianResponse.create({

          user: req.user._id,

          guardianName,

        });

      res.status(201).json(
        response
      );

    } catch (error) {

      res.status(500).json({
        message: error.message,
      });

    }

};

/* GET */

export const getResponses =
  async (req, res) => {

    try {

      const responses =

        await GuardianResponse.find({

          user: req.user._id,

        }).sort({ createdAt: -1 });

      res.status(200).json(
        responses
      );

    } catch (error) {

      res.status(500).json({
        message: error.message,
      });

    }

};

/* ACKNOWLEDGE */

export const acknowledgeResponse =
  async (req, res) => {

    try {

      const response =

        await GuardianResponse.findById(

          req.params.id

        );

      if (!response) {

        return res.status(404).json({
          message:
            "Response not found",
        });

      }

      response.status =
        "acknowledged";

      response.responseTime = 2;

      await response.save();

      res.status(200).json(
        response
      );

    } catch (error) {

      res.status(500).json({
        message: error.message,
      });

    }

};