import mongoose from "mongoose";

const chatMessageSchema =
  new mongoose.Schema({

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    message: {
      type: String,
      required: true,
    },

    sender: {
      type: String,
      default: "user",
    },

  }, {
    timestamps: true,
  });

const ChatMessage =
  mongoose.model(
    "ChatMessage",
    chatMessageSchema
  );

export default ChatMessage;
