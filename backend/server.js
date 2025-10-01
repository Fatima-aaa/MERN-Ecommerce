const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');

dotenv.config();
const app = express();

// Middleware
app.use(express.json());  // Parses JSON body
app.use(cors());  // CORS for frontend-backend communication

// Import and use product routes
const productRoutes = require('./routes/productRoutes');
app.use('/api/products', productRoutes);  //  Correct routae

const path = require("path");
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Import routes
const formRoutes = require("./routes/formRoutes");
app.use("/api/form", formRoutes);

// OPTIONAL: Import Auth Routes (only if the file exists)
const authRoutes = require("./routes/authRoutes");
app.use("/api/auth", authRoutes);

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
    .then(() => console.log('✅ MongoDB Connected'))
    .catch((err) => console.log('❌ Error connecting to MongoDB:', err));

// Home route for testing
app.get("/", (req, res) => {
    res.send("API is running...");
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
