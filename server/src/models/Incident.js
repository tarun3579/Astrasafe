import mongoose from "mongoose";

const incidentSchema =
  new mongoose.Schema({

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    title: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      required: true,
    },

    type: {
      type: String,
      default: "warning",
    },

    severity: {
      type: String,
      default: "medium",
    },

  }, {
    timestamps: true,
  });

const Incident =
  mongoose.model(
    "Incident",
    incidentSchema
  );

export default Incident;