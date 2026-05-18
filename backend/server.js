// =============================================
// SERVER.JS - Main Entry Point
// AI-Based Employee Performance Analytics
// =============================================

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

// Load environment variables
dotenv.config();

// Import routes
const authRoutes = require("./routes/authRoutes");
const employeeRoutes = require("./routes/employeeRoutes");
const aiRoutes = require("./routes/aiRoutes");

// Import error handler middleware
const errorHandler = require("./middleware/errorHandler");

// Initialize Express app
const app = express();

// =============================================
// MIDDLEWARE
// =============================================

// CORS Configuration - Allow frontend to communicate with backend
app.use(
  cors({
    origin: [
      "http://localhost:5173", // Vite default dev port
      "http://localhost:3000",
      process.env.FRONTEND_URL || "*",
    ],
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// Parse incoming JSON requests
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

// =============================================
// DATABASE CONNECTION
// =============================================
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    process.exit(1);
  }
};

connectDB();

// =============================================
// ROUTES
// =============================================

// Health check route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "AI Employee Performance Analytics API is running 🚀",
    version: "1.0.0",
  });
});

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/employees", employeeRoutes);
app.use("/api/ai", aiRoutes);

// =============================================
// ERROR HANDLING MIDDLEWARE (must be last)
// =============================================
app.use(errorHandler);

// Handle 404 routes
app.use("*", (req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found`,
  });
});

// =============================================
// START SERVER
// =============================================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📡 API Base URL: http://localhost:${PORT}/api`);
  console.log(`🌍 Environment: ${process.env.NODE_ENV || "development"}`);
});
