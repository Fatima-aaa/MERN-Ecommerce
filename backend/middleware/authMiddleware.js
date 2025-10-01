const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
    // Check if the Authorization header is present
    const authHeader = req.header("Authorization");
    console.log("Authorization header received:", authHeader);
    if (!authHeader) {
        return res.status(401).json({ message: "No token, authorization denied" });
    }

    // Split the header and get the token part (after "Bearer ")
    const token = authHeader.split(" ")[1];
    

    if (!token) {
        return res.status(401).json({ message: "Invalid token format" });
    }

    try {
        // Verify the token using JWT secret from environment variables
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        
        // Attach user info to the request object
        req.user = decoded;
        next(); // Move to the next middleware or route handler
    } catch (err) {
        console.error("JWT verification failed:", err);
        res.status(401).json({ message: "Invalid or expired token" });
    }
};

module.exports = authMiddleware;
