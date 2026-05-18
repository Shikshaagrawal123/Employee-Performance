// =============================================
// models/Employee.js - Employee Schema
// =============================================

const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Employee name is required"],
      trim: true,
      minlength: [2, "Name must be at least 2 characters"],
      maxlength: [100, "Name cannot exceed 100 characters"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "Please enter a valid email address"],
    },
    department: {
      type: String,
      required: [true, "Department is required"],
      enum: {
        values: [
          "Engineering",
          "Marketing",
          "Sales",
          "HR",
          "Finance",
          "Operations",
          "Design",
          "Product",
          "Legal",
          "Customer Support",
        ],
        message: "{VALUE} is not a valid department",
      },
    },
    skills: {
      type: [String],
      required: [true, "At least one skill is required"],
      validate: {
        validator: function (arr) {
          return arr.length > 0;
        },
        message: "Employee must have at least one skill",
      },
    },
    performanceScore: {
      type: Number,
      required: [true, "Performance score is required"],
      min: [0, "Performance score cannot be less than 0"],
      max: [100, "Performance score cannot exceed 100"],
    },
    yearsOfExperience: {
      type: Number,
      required: [true, "Years of experience is required"],
      min: [0, "Years of experience cannot be negative"],
      max: [50, "Years of experience seems too high"],
    },
    position: {
      type: String,
      trim: true,
      default: "Employee",
    },
    // Store AI-generated recommendations
    aiRecommendation: {
      promotionRecommendation: { type: String, default: "" },
      trainingsuggestions: { type: [String], default: [] },
      feedback: { type: String, default: "" },
      ranking: { type: String, default: "" },
      generatedAt: { type: Date },
    },
    // Soft delete flag
    isActive: {
      type: Boolean,
      default: true,
    },
    // Reference to who added this employee
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  {
    timestamps: true,
  }
);

// =============================================
// INDEX for faster searches
// =============================================
employeeSchema.index({ email: 1 });
employeeSchema.index({ department: 1 });
employeeSchema.index({ performanceScore: -1 });
employeeSchema.index({ name: "text", department: "text" });

// =============================================
// VIRTUAL: Full employee info summary
// =============================================
employeeSchema.virtual("performanceLevel").get(function () {
  if (this.performanceScore >= 85) return "Excellent";
  if (this.performanceScore >= 70) return "Good";
  if (this.performanceScore >= 50) return "Average";
  return "Needs Improvement";
});

employeeSchema.set("toJSON", { virtuals: true });

module.exports = mongoose.model("Employee", employeeSchema);
