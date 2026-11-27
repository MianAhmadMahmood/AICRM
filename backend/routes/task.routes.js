import { Router } from "express";

import {
  getTasks,
  createTasks,
  updateTasks,
  deleteTasks,
} from "../controllers/task.controller.js";

import { protect } from "../middleware/auth.middleware.js";

const router = Router();

router.use(protect);

router.route("/")
  .get(getTasks)
  .post(createTasks);

router.route("/:id")
  .put(updateTasks)
  .delete(deleteTasks);

export default router;