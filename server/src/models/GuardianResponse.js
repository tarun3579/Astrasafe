import mongoose from "mongoose";

const guardianResponseSchema =
  new mongoose.Schema({

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    guardianName: {
      type: String,
      required: true,
    },

    status: {
      type: String,
      default: "pending",
    },

    responseTime: {
      type: Number,
      default: 0,
    },

  }, {
    timestamps: true,
  });

const GuardianResponse =
  mongoose.model(
    "GuardianResponse",
    guardianResponseSchema
  );

export default GuardianResponse;