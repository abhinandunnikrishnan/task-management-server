
const express = require("express");

const router = express.Router();

const {
    createTask,
    getTasks,
    updateTask,
    deleteTask,
    getTaskStats,
    getEmployees
} = require("../controllers/taskController");

const {
    verifyToken,
    verifyAdmin
} = require("../middleware/authMiddleware");

// Dashboard statistics
router.get("/stats", verifyToken, verifyAdmin, getTaskStats);

// Get employees for task assignment
router.get("/employees", verifyToken, verifyAdmin, getEmployees);

// Get all tasks or filter by status
router.get("/", verifyToken, getTasks);

// Create task
router.post("/", verifyToken, verifyAdmin, createTask);

// Update task
router.put("/:id", verifyToken, updateTask);

// Delete task
router.delete("/:id", verifyToken, verifyAdmin, deleteTask);

module.exports = router;
