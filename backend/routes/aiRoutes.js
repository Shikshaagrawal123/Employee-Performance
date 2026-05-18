// =============================================
// routes/aiRoutes.js
// AI Recommendation Routes
// =============================================

const express = require("express");
const router = express.Router();

const { generateRecommendation, getSavedRecommendation } = require("../controllers/aiController");
const { protect } = require("../middleware/authMiddleware");

// All AI routes require authentication
router.use(protect);

// POST /api/ai/recommend  — Generate new AI recommendation
router.post("/recommend", generateRecommendation);

// GET /api/ai/recommend/:id  — Fetch saved recommendation for employee
router.get("/recommend/:id", getSavedRecommendation);

module.exports = router;
