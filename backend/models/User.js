const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  fullname: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true },
  password: { type: String, required: true },
  // New fields for address details
  address: { type: String, default: "" },
  city: { type: String, default: "" },
  postalCode: { type: String, default: "" },
  profileImage: { type: String },
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);
