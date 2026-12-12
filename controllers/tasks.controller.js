const { uuid } = require("uuidv4");
const tasks = require("../models/tasks");
const createError = require("http-errors");

module.exports.createTask = (req, res) => {
  const { body } = req;
  tasks.push({ ...body, id: uuid(), isDone: false });

  res.status(201).send(tasks[tasks.length - 1]);
};

module.exports.getTasks = (req, res) => {
  res.status(200).send(tasks);
};

module.exports.getTaskById = (req, res, next) => {
  const { id } = req.params;

  const foundTask = tasks.find((t) => t.id === id);
  if (foundTask) {
    return res.status(200).send(foundTask);
  }
  next(createError(404, "Task not found"));
};

module.exports.updateTaskById = (req, res, next) => {
  const {
    body,
    params: { id },
  } = req;

  const foundTaskIndex = tasks.findIndex((t) => t.id === id);
  if (foundTaskIndex === -1) {
    return next(createError(404, "Task not found"));
  }

  tasks[foundTaskIndex] = { ...tasks[foundTaskIndex], ...body };
  res.status(200).send(tasks[foundTaskIndex]);
};

module.exports.deleteTaskById = (req, res, next) => {
  const { id } = req.params;

  const foundTaskIndex = tasks.findIndex((t) => t.id === id);
  if (foundTaskIndex === -1) {
    return next(createError(404, "Task not found"));
  }
  tasks.splice(foundTaskIndex, 1);
  res.status(204).send();
};
