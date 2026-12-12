const express = require("express");
const {
  createTask,
  getTaskById,
  getTasks,
  updateTaskById,
  deleteTaskById,
} = require("./controllers/tasks.controller");
const {
  validateTaskOnCreate,
  validateTaskOnUpdate,
} = require("./middleware/validate");
const {
  validationErrorHandler,
  errorHandler,
} = require("./middleware/errorHandlers");

const app = express();
app.use(express.json());

app.post("/tasks", validateTaskOnCreate, createTask);
app.get("/tasks", getTasks);
app.get("/tasks/:id", getTaskById);
app.patch("/tasks/:id", validateTaskOnUpdate, updateTaskById);
app.delete("/tasks/:id", deleteTaskById);

app.use(validationErrorHandler, errorHandler);

module.exports = app;
