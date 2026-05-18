// =============================================
// controllers/aiController.js
// Handles AI-powered recommendations using OpenAI
// =============================================

const OpenAI = require("openai");
const Employee = require("../models/Employee");

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// =============================================
// @route   POST /api/ai/recommend
// @desc    Generate AI recommendation for an employee
// @access  Private
// =============================================
const generateRecommendation = async (req, res, next) => {
  try {
    const { employeeId } = req.body;

    if (!employeeId) {
      return res.status(400).json({
        success: false,
        message: "Employee ID is required",
      });
    }

    // Fetch employee data
    const employee = await Employee.findById(employeeId);
    if (!employee) {
      return res.status(404).json({
        success: false,
        message: "Employee not found",
      });
    }

    // Build the prompt for OpenAI
    const prompt = `
You are an expert HR Analytics AI system. Analyze the following employee data and provide detailed recommendations.

Employee Data:
- Name: ${employee.name}
- Department: ${employee.department}
- Position: ${employee.position}
- Skills: ${employee.skills.join(", ")}
- Performance Score: ${employee.performanceScore}/100
- Years of Experience: ${employee.yearsOfExperience} years
- Performance Level: ${employee.performanceLevel}

Please provide a comprehensive analysis in the following JSON format ONLY (no extra text):
{
  "promotionRecommendation": "A detailed paragraph about whether this employee should be promoted, with clear reasoning based on their performance score, skills, and experience",
  "ranking": "One of: Top Performer / Strong Performer / Average Performer / Needs Improvement — with a brief justification",
  "trainingSuggestions": [
    "Specific training suggestion 1 relevant to their skills and department",
    "Specific training suggestion 2",
    "Specific training suggestion 3"
  ],
  "feedback": "Constructive, personalized feedback paragraph for the employee covering their strengths and areas for improvement"
}
    `.trim();

    // Call OpenAI API
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content:
            "You are an expert HR analytics assistant. Always respond with valid JSON only. No markdown, no extra text.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 800,
    });

    // Parse AI response
    const rawResponse = completion.choices[0].message.content.trim();
    let aiData;

    try {
      aiData = JSON.parse(rawResponse);
    } catch (parseError) {
      // If parsing fails, extract JSON from the response
      const jsonMatch = rawResponse.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        aiData = JSON.parse(jsonMatch[0]);
      } else {
        throw new Error("Failed to parse AI response");
      }
    }

    // Save recommendation to employee record
    employee.aiRecommendation = {
      promotionRecommendation: aiData.promotionRecommendation || "",
      trainingsuggestions: aiData.trainingSuggestions || [],
      feedback: aiData.feedback || "",
      ranking: aiData.ranking || "",
      generatedAt: new Date(),
    };
    await employee.save();

    res.status(200).json({
      success: true,
      message: "AI recommendation generated successfully",
      data: {
        employee: {
          id: employee._id,
          name: employee.name,
          department: employee.department,
          performanceScore: employee.performanceScore,
        },
        recommendation: {
          promotionRecommendation: aiData.promotionRecommendation,
          ranking: aiData.ranking,
          trainingSuggestions: aiData.trainingSuggestions,
          feedback: aiData.feedback,
          generatedAt: new Date(),
        },
      },
    });
  } catch (error) {
    // Handle OpenAI specific errors
    if (error.code === "insufficient_quota") {
      return res.status(402).json({
        success: false,
        message: "OpenAI API quota exceeded. Please check your API key billing.",
      });
    }
    if (error.code === "invalid_api_key") {
      return res.status(401).json({
        success: false,
        message: "Invalid OpenAI API key. Please check your configuration.",
      });
    }
    next(error);
  }
};

// =============================================
// @route   GET /api/ai/recommend/:id
// @desc    Get saved AI recommendation for an employee
// @access  Private
// =============================================
const getSavedRecommendation = async (req, res, next) => {
  try {
    const employee = await Employee.findById(req.params.id);
    if (!employee) {
      return res.status(404).json({
        success: false,
        message: "Employee not found",
      });
    }

    if (!employee.aiRecommendation?.generatedAt) {
      return res.status(404).json({
        success: false,
        message: "No AI recommendation found for this employee. Generate one first.",
      });
    }

    res.status(200).json({
      success: true,
      data: {
        employee: {
          id: employee._id,
          name: employee.name,
          department: employee.department,
          performanceScore: employee.performanceScore,
        },
        recommendation: employee.aiRecommendation,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { generateRecommendation, getSavedRecommendation };
