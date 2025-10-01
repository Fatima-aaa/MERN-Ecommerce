const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const { uploadProfileImage, updateUserProfile } = require("../controllers/authController");
const upload = require("../middleware/multerMiddleware");

// Signup Route
router.post("/signup", async (req, res) => {
    try {
        const { fullname, email, phone, password } = req.body;

        // Check if user already exists
        let user = await User.findOne({ email });
        if (user) return res.status(400).json({ message: "User already exists" });

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Create user
        user = new User({ fullname, email, phone, password: hashedPassword });
        await user.save();

        res.status(201).json({ message: "User registered successfully" });

    } catch (error) {
        console.error("Error in signup:", error);
        res.status(500).json({ message: "Server Error" });
    }
});

// Signin Route
router.post("/signin", async (req, res) => {
    try {
        const { email, password } = req.body;
        
        // Check if user exists
        let user = await User.findOne({ email });
        if (!user) return res.status(400).json({ message: "User not found" });

        // Check if the password is correct
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

        // Generate JWT token
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
        res.json({ token, user });
    } catch (error) {
        console.error("Error in signin:", error);
        res.status(500).json({ message: "Server error" });
    }
});

// Check Email Route (for Forgot Password or Registration)
router.post("/check-email", async (req, res) => {
    const { email } = req.body;

    try {
        const user = await User.findOne({ email }); // Check if user exists

        if (!user) {
            return res.status(404).json({ message: "Email not found." });
        }

        res.json({ message: "Email exists. Proceed to reset." });

    } catch (error) {
        console.error("Error checking email:", error);
        res.status(500).json({ message: "Server error" });
    }
});

router.post("/reset-password", async (req, res) => {
    try {
        const { email, newPassword } = req.body;

        // Check if user exists
        let user = await User.findOne({ email });
        if (!user) return res.status(404).json({ message: "User not found" });

        // Hash new password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(newPassword, salt);

        // Update password in database
        user.password = hashedPassword;
        await user.save();

        res.json({ message: "Password reset successfully" });
    } catch (error) {
        console.error("Error resetting password:", error);
        res.status(500).json({ message: "Server error" });
    }
});

// Update user profile
router.put("/updateProfile", authMiddleware, async (req, res) => {
    try {
      const { firstName, lastName, address, city, postalCode, phone, email } = req.body;
      // Assuming your User model uses 'fullname' for name. Adjust as needed.
      const updatedUser = await User.findByIdAndUpdate(
        req.user.id,
        {
          fullname: `${firstName} ${lastName}`,
          address,
          city,
          postalCode,
          phone,
          email,
        },
        { new: true }
      );
      if (!updatedUser) {
        return res.status(404).json({ message: "User not found" });
      }
      res.json({ message: "Profile updated successfully", user: updatedUser });
    } catch (error) {
      console.error("Error updating profile:", error);
      res.status(500).json({ message: "Server error" });
    }
  });
  
// GET user details (protected route)
router.get("/me", authMiddleware, async (req, res) => {
    try {
      // req.user is set by authMiddleware from the decoded JWT payload
      const user = await User.findById(req.user.id).select("-password");
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      res.json(user);
    } catch (error) {
      console.error("Error fetching user data:", error);
      res.status(500).json({ message: "Server error" });
    }
  });
  
  // Upload Profile Image Route
router.post("/uploadProfileImage", authMiddleware, upload.single("profileImage"), uploadProfileImage);

// Update Profile Route
router.put("/updateProfile", authMiddleware, updateUserProfile);

// Export router
module.exports = router;
