const express = require("express");
const Form = require("../models/Form");

const router = express.Router();

// Route to handle form submission
router.post("/", async (req, res) => {
    try {
        const { firstName, lastName, address, city, postalCode, phone, email } = req.body;
        const newForm = new Form({ firstName, lastName, address, city, postalCode, phone, email });
        await newForm.save();
        res.status(201).json({ message: "Form submitted successfully!" });
    } catch (error) {
        res.status(500).json({ error: "Internal Server Error" });
    }
});

module.exports = router;
