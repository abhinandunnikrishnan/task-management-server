
const Task = require("../models/task");
const User = require("../models/user");
const mongoose = require("mongoose");

// 1. Create Task (Admin only)
const createTask = async (req, res) => {
    try {
        const { title, description, priority, assignedTo } = req.body;

        if (!title || !description || !priority || !assignedTo) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        if (!["Low", "Medium", "High"].includes(priority)) {
            return res.status(400).json({
                message: "Invalid priority"
            });
        }

        if (!mongoose.isValidObjectId(assignedTo)) {
            return res.status(400).json({
                message: "Invalid employee ID"
            });
        }

        const employee = await User.findOne({
            _id: assignedTo,
            role: "employee"
        });

        if (!employee) {
            return res.status(404).json({
                message: "Employee not found"
            });
        }

        const task = new Task({
            title,
            description,
            priority,
            assignedTo
        });

        await task.save();

        res.status(201).json({
            message: "Task created successfully",
            task
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to create task",
            error: error.message
        });
    }
};


// 2. Get Tasks
const getTasks = async (req, res) => {
    try {
        const { status } = req.query;

        let filter = {};

        // Employees can only see their assigned tasks
        if (req.user.role === "employee") {
            filter.assignedTo = req.user.id;
        }

        // Filter tasks by status
        if (status) {
            if (!["Pending", "In Progress", "Completed"].includes(status)) {
                return res.status(400).json({
                    message: "Invalid task status"
                });
            }

            filter.status = status;
        }

        const tasks = await Task.find(filter)
            .populate("assignedTo", "name email")
            .sort({ createdAt: -1 });

        res.status(200).json({
            message: "Tasks fetched successfully",
            tasks
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch tasks",
            error: error.message
        });
    }
};


// 3. Update Task
const updateTask = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: "Invalid task ID"
            });
        }

        const task = await Task.findById(id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        // Employee can update only their own task status
        if (req.user.role === "employee") {

            if (task.assignedTo.toString() !== req.user.id) {
                return res.status(403).json({
                    message: "You cannot update this task"
                });
            }

            const { status } = req.body;

            if (Object.keys(req.body).length !== 1 || !status) {
                return res.status(400).json({
                    message: "Employees can only update task status"
                });
            }

            if (!["Pending", "In Progress", "Completed"].includes(status)) {
                return res.status(400).json({
                    message: "Invalid task status"
                });
            }

            task.status = status;

        } else if (req.user.role === "admin") {

            const { title, description, priority, assignedTo, status } = req.body;

            if (title !== undefined) task.title = title;
            if (description !== undefined) task.description = description;

            if (priority !== undefined) {
                if (!["Low", "Medium", "High"].includes(priority)) {
                    return res.status(400).json({
                        message: "Invalid priority"
                    });
                }
                task.priority = priority;
            }

            if (status !== undefined) {
                if (!["Pending", "In Progress", "Completed"].includes(status)) {
                    return res.status(400).json({
                        message: "Invalid task status"
                    });
                }
                task.status = status;
            }

            if (assignedTo !== undefined) {
                if (!mongoose.isValidObjectId(assignedTo)) {
                    return res.status(400).json({
                        message: "Invalid employee ID"
                    });
                }

                const employee = await User.findOne({
                    _id: assignedTo,
                    role: "employee"
                });

                if (!employee) {
                    return res.status(404).json({
                        message: "Employee not found"
                    });
                }

                task.assignedTo = assignedTo;
            }

        } else {
            return res.status(403).json({
                message: "Access denied"
            });
        }

        await task.save();

        res.status(200).json({
            message: "Task updated successfully",
            task
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to update task",
            error: error.message
        });
    }
};


// 4. Delete Task (Admin only)
const deleteTask = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: "Invalid task ID"
            });
        }

        const task = await Task.findByIdAndDelete(id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            message: "Task deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to delete task",
            error: error.message
        });
    }
};


// 5. Dashboard Statistics (Admin only)
const getTaskStats = async (req, res) => {
    try {
        const totalTasks = await Task.countDocuments();

        const completedTasks = await Task.countDocuments({
            status: "Completed"
        });

        const pendingTasks = await Task.countDocuments({
            status: "Pending"
        });

        res.status(200).json({
            totalTasks,
            completedTasks,
            pendingTasks
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch statistics",
            error: error.message
        });
    }
};


// 6. Get All Employees (Admin only)
const getEmployees = async (req, res) => {
    try {
        const employees = await User.find(
            { role: "employee" },
            "name email"
        );

        res.status(200).json({
            employees
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch employees",
            error: error.message
        });
    }
};


module.exports = {
    createTask,
    getTasks,
    updateTask,
    deleteTask,
    getTaskStats,
    getEmployees
};
