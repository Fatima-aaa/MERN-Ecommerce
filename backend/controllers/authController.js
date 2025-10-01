const User = require("../models/User");
const fs = require("fs");
const path = require("path");

// Upload Profile Image Handler
exports.uploadProfileImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    // Create an absolute URL for the uploaded image
    const imageUrl = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;

    res.status(200).json({ imageUrl });
  } catch (error) {
    console.error("Error uploading image:", error);
    res.status(500).json({ message: "Error uploading image" });
  }
};

// Update Profile Handler
exports.updateUserProfile = async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      email,
      phone,
      address,
      city,
      postalCode,
      profileImage,
    } = req.body;
    const userId = req.user.id;

    const user = await User.findById(userId);
    if (!user)
      return res.status(404).json({ message: "User not found" });

    // Update user fields
    user.fullname = `${firstName} ${lastName}`;
    user.email = email;
    user.phone = phone;
    user.address = address;
    user.city = city;
    user.postalCode = postalCode;
    // Only update the profile image if a new URL is provided
    if (profileImage) user.profileImage = profileImage;

    await user.save();

    res.status(200).json({ message: "Profile updated successfully", user });
  } catch (error) {
    console.error("Error updating profile:", error);
    res.status(500).json({ message: "Error updating profile" });
  }
};
