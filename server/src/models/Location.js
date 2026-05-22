import mongoose from "mongoose";

const locationSchema =
  new mongoose.Schema({

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    latitude: {
      type: Number,
      required: true,
    },

    longitude: {
      type: Number,
      required: true,
    },

  }, {
    timestamps: true,
  });

const Location =
  mongoose.model(
    "Location",
    locationSchema
  );

export default Location;