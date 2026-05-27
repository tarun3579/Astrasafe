import Incident
from "../models/Incident.js";

/* CREATE */

export const createIncident =
  async (

    userId,
    title,
    description,
    type = "warning",
    severity = "medium"

  ) => {

    try {

      await Incident.create({

        user: userId,

        title,
        description,
        type,
        severity,

      });

    } catch (error) {

      console.log(error);

    }

};

/* GET */

export const getIncidents =
  async (req, res) => {

    try {

      const incidents =

        await Incident.find({

          user: req.user._id,

        }).sort({ createdAt: -1 });

      res.status(200).json(
        incidents
      );

    } catch (error) {

      res.status(500).json({
        message: error.message,
      });

    }

};