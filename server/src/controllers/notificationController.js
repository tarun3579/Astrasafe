import Notification
from "../models/Notification.js";

/* CREATE */

export const createNotification =
  async (

    userId,
    title,
    message,
    type = "info"

  ) => {

    try {

      await Notification.create({

        user: userId,

        title,
        message,
        type,

      });

    } catch (error) {

      console.log(error);

    }

};

/* GET */

export const getNotifications =
  async (req, res) => {

    try {

      const notifications =

        await Notification.find({

          user: req.user._id,

        }).sort({ createdAt: -1 });

      res.status(200).json(
        notifications
      );

    } catch (error) {

      res.status(500).json({
        message: error.message,
      });

    }

};

/* MARK AS READ */

export const markAsRead =
  async (req, res) => {

    try {

      const notification =

        await Notification.findById(
          req.params.id
        );

      if (!notification) {

        return res.status(404).json({
          message:
            "Notification not found",
        });

      }

      notification.read = true;

      await notification.save();

      res.status(200).json({
        message:
          "Notification updated",
      });

    } catch (error) {

      res.status(500).json({
        message: error.message,
      });

    }

};