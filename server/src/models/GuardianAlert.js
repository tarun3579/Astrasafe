import mongoose from "mongoose";

const guardianAlertSchema =
  new mongoose.Schema({

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    contact: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Contact",
    },

    emergency: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Emergency",
    },

    status: {
      type: String,
      default: "sent",
    },

    message: {
      type: String,
      default:
        "Emergency alert sent to guardian",
    },

  }, {
    timestamps: true,
  });

const GuardianAlert =
  mongoose.model(
    "GuardianAlert",
    guardianAlertSchema
  );

export default GuardianAlert;