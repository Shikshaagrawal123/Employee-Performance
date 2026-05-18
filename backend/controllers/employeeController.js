// =============================================
// controllers/employeeController.js
// Handles all Employee CRUD operations
// =============================================

const { validationResult } = require("express-validator");
const Employee = require("../models/Employee");

// =============================================
// @route   POST /api/employees
// @desc    Add a new employee
// @access  Private
// =============================================
const createEmployee = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: errors.array(),
      });
    }

    const { name, email, department, skills, performanceScore, yearsOfExperience, position } =
      req.body;

    // Check for duplicate email
    const existingEmployee = await Employee.findOne({ email });
    if (existingEmployee) {
      return res.status(400).json({
        success: false,
        message: "An employee with this email already exists",
      });
    }

    // Create employee
    const employee = await Employee.create({
      name,
      email,
      department,
      skills: Array.isArray(skills) ? skills : skills.split(",").map((s) => s.trim()),
      performanceScore: Number(performanceScore),
      yearsOfExperience: Number(yearsOfExperience),
      position: position || "Employee",
      createdBy: req.user.id,
    });

    res.status(201).json({
      success: true,
      message: "Employee added successfully",
      data: { employee },
    });
  } catch (error) {
    next(error);
  }
};

// =============================================
// @route   GET /api/employees
// @desc    Get all employees with optional filters
// @access  Private
// =============================================
const getAllEmployees = async (req, res, next) => {
  try {
    const {
      department,
      minScore,
      maxScore,
      sortBy = "createdAt",
      order = "desc",
      page = 1,
      limit = 10,
    } = req.query;

    // Build filter object
    const filter = { isActive: true };
    if (department) filter.department = department;
    if (minScore || maxScore) {
      filter.performanceScore = {};
      if (minScore) filter.performanceScore.$gte = Number(minScore);
      if (maxScore) filter.performanceScore.$lte = Number(maxScore);
    }

    // Sorting
    const sortOrder = order === "asc" ? 1 : -1;
    const sortObj = { [sortBy]: sortOrder };

    // Pagination
    const skip = (Number(page) - 1) * Number(limit);

    const [employees, total] = await Promise.all([
      Employee.find(filter)
        .sort(sortObj)
        .skip(skip)
        .limit(Number(limit))
        .populate("createdBy", "name email"),
      Employee.countDocuments(filter),
    ]);

    res.status(200).json({
      success: true,
      data: {
        employees,
        pagination: {
          total,
          page: Number(page),
          pages: Math.ceil(total / Number(limit)),
          limit: Number(limit),
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

// =============================================
// @route   GET /api/employees/search
// @desc    Search employees by name, department, or skills
// @access  Private
// =============================================
const searchEmployees = async (req, res, next) => {
  try {
    const { q, department, minScore, maxScore } = req.query;

    const filter = { isActive: true };

    // Text search on name or department
    if (q) {
      filter.$or = [
        { name: { $regex: q, $options: "i" } },
        { department: { $regex: q, $options: "i" } },
        { skills: { $in: [new RegExp(q, "i")] } },
        { position: { $regex: q, $options: "i" } },
      ];
    }

    if (department) filter.department = department;
    if (minScore || maxScore) {
      filter.performanceScore = {};
      if (minScore) filter.performanceScore.$gte = Number(minScore);
      if (maxScore) filter.performanceScore.$lte = Number(maxScore);
    }

    const employees = await Employee.find(filter)
      .sort({ performanceScore: -1 })
      .limit(50);

    res.status(200).json({
      success: true,
      data: {
        employees,
        count: employees.length,
      },
    });
  } catch (error) {
    next(error);
  }
};

// =============================================
// @route   GET /api/employees/:id
// @desc    Get a single employee by ID
// @access  Private
// =============================================
const getEmployeeById = async (req, res, next) => {
  try {
    const employee = await Employee.findById(req.params.id).populate(
      "createdBy",
      "name email"
    );

    if (!employee || !employee.isActive) {
      return res.status(404).json({
        success: false,
        message: "Employee not found",
      });
    }

    res.status(200).json({
      success: true,
      data: { employee },
    });
  } catch (error) {
    next(error);
  }
};

// =============================================
// @route   PUT /api/employees/:id
// @desc    Update employee details
// @access  Private
// =============================================
const updateEmployee = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: errors.array(),
      });
    }

    const { skills, performanceScore, yearsOfExperience, ...rest } = req.body;

    // Build update object
    const updateData = { ...rest };
    if (skills) {
      updateData.skills = Array.isArray(skills)
        ? skills
        : skills.split(",").map((s) => s.trim());
    }
    if (performanceScore !== undefined) updateData.performanceScore = Number(performanceScore);
    if (yearsOfExperience !== undefined) updateData.yearsOfExperience = Number(yearsOfExperience);

    const employee = await Employee.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: "Employee not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Employee updated successfully",
      data: { employee },
    });
  } catch (error) {
    next(error);
  }
};

// =============================================
// @route   DELETE /api/employees/:id
// @desc    Soft delete employee
// @access  Private
// =============================================
const deleteEmployee = async (req, res, next) => {
  try {
    const employee = await Employee.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: "Employee not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Employee deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createEmployee,
  getAllEmployees,
  searchEmployees,
  getEmployeeById,
  updateEmployee,
  deleteEmployee,
};
