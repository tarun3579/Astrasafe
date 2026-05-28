import ChatMessage
from "../models/ChatMessage.js";

/* GET */

export const getMessages =
  async (req, res) => {

    try {

      const messages =

        await ChatMessage.find({

          user: req.user._id,

        }).sort({ createdAt: 1 });

      res.status(200).json(
        messages
      );

    } catch (error) {

      res.status(500).json({
        message: error.message,
      });

    }

};

/* SEND */

export const sendMessage =
  async (req, res) => {

    try {

      const { message } = req.body;

      const newMessage =

        await ChatMessage.create({

          user: req.user._id,

          message,

        });

      res.status(201).json(
        newMessage
      );

    } catch (error) {

      res.status(500).json({
        message: error.message,
      });

    }

};