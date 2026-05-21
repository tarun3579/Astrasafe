import mongoose from "mongoose";

const contactSchema =
  new mongoose.Schema({

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    name: {
      type: String,
      required: true,
    },

    phone: {
      type: String,
      required: true,
    },

    relationship: {
      type: String,
      required: true,
    },

  }, {
    timestamps: true,
  });

const Contact =
  mongoose.model(
    "Contact",
    contactSchema
  );

export default Contact;