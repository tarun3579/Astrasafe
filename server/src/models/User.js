import mongoose from "mongoose";

const userSchema = new mongoose.Schema({

  fullName: {
    type: String,
    required: true,
  },

  email: {
    type: String,
    required: true,
    unique: true,
  },

  mobile: {
    type: String,
    required: true,
  },

  password: {
  type: String,
  required: true,
},

emailVerified: {
  type: Boolean,
  default: false,
},
mobileVerified: {
  type: Boolean,
  default: false,
},

verificationToken: {
  type: String,
  default: null,
},

}, {
  timestamps: true,
});

const User = mongoose.model("User", userSchema);

export default User;