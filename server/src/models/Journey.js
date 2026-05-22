import mongoose from "mongoose";

const journeySchema =
  new mongoose.Schema({

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    status: {
      type: String,
      default: "active",
    },

    locations: [

      {
        latitude: Number,
        longitude: Number,
        timestamp: {
          type: Date,
          default: Date.now,
        },
      },

    ],

    startedAt: {
      type: Date,
      default: Date.now,
    },

    endedAt: {
      type: Date,
    },

  }, {
    timestamps: true,
  });

const Journey =
  mongoose.model(
    "Journey",
    journeySchema
  );

export default Journey;