
import { Task } from "../models/Task.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";

// GET ALL TASKS
export const getTasks = asyncHandler(async (req, res) => {
  const { status, priority, relatedLead } = req.query;

  const filter = {
    owner: req.user._id,
  };

  if (status) filter.status = status;
  if (priority) filter.priority = priority;
  if (relatedLead) filter.relatedLead = relatedLead;

  const tasks = await Task.find(filter)
    .sort({ status: 1, dueDate: 1, createdAt: -1 })
    .populate("relatedLead", "name company")
    .populate("relatedContact", "company name");

  res.json({
    success: true,
    count: tasks.length,
    tasks,
  });
});

// GET SINGLE TASK
export const getTask = asyncHandler(async (req, res) => {
  const task = await Task.findOne({
    _id: req.params.id,
    owner: req.user._id,
  });

  if (!task) {
    throw new ApiError(404, "Task not found");
  }

  res.json({
    success: true,
    task,
  });
});

// CREATE TASK
export const createTasks = asyncHandler(async (req, res) => {
  const task = await Task.create({
    ...req.body,
    owner: req.user._id,
  });

  res.status(201).json({
    success: true,
    task,
  });
});

// UPDATE TASK
export const updateTasks = asyncHandler(async (req, res) => {
  const { owner, _id, ...updates } = req.body;

  if (updates.status === "Completed") {
    updates.completedAt = new Date();
  }

  if (updates.status && updates.status !== "Completed") {
    updates.completedAt = null;
  }

  const task = await Task.findOneAndUpdate(
    {
      _id: req.params.id,
      owner: req.user._id,
    },
    updates,
    {
      new: true,
      runValidators: true,
    }
  );

  if (!task) {
    throw new ApiError(404, "Task not found");
  }

  res.json({
    success: true,
    task,
  });
});

// DELETE TASK
export const deleteTasks = asyncHandler(async (req, res) => {
  const task = await Task.findOneAndDelete({
    _id: req.params.id,
    owner: req.user._id,
  });

  if (!task) {
    throw new ApiError(404, "Task not found");
  }

  res.json({
    success: true,
    message: "Task deleted successfully",
  });
});
