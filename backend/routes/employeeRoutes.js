// =============================================
// routes/employeeRoutes.js
// Employee CRUD Routes
// =============================================

const express = require("express");
const router = express.Router();

const {
  createEmployee,
  getAllEmployees,
  searchEmployees,
  getEmployeeById,
  updateEmployee,
  deleteEmployee,
} = require("../controllers/employeeController");

const { protect } = require("../middleware/authMiddleware");
const { employeeValidation } = require("../middleware/validators");

// All routes below are protected (require JWT)
router.use(protect);

// GET /api/employees/search  (must be before /:id)
router.get("/search", searchEmployees);

// GET /api/employees
// POST /api/employees
router.route("/")
  .get(getAllEmployees)
  .post(employeeValidation, createEmployee);

// GET /api/employees/:id
// PUT /api/employees/:id
// DELETE /api/employees/:id
router.route("/:id")
  .get(getEmployeeById)
  .put(updateEmployee)
  .delete(deleteEmployee);

module.exports = router;
