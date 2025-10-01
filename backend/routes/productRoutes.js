const express = require('express');
const router = express.Router();
const Product = require('../models/Product'); // Ensure this path is correct

// Route to fetch all products
router.get('/', async (req, res) => {
    try {
        const products = await Product.find(); // Fetch all products
        res.json(products); // Send as JSON response
    } catch (error) {
        console.error("Error fetching products:", error);
        res.status(500).json({ message: 'Error fetching products', error: error.message });
    }
});

module.exports = router;
