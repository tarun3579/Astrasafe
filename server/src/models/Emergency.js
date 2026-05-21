import mongoose from "mongoose";

const emergencySchema =
  new mongoose.Schema({

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    message: {
      type: String,
      default: "Emergency SOS Activated",
    },

    status: {
      type: String,
      default: "active",
    },

  }, {
    timestamps: true,
  });

const Emergency =
  mongoose.model(
    "Emergency",
    emergencySchema
  );

export default Emergency;