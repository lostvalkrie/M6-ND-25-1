const { uuid } = require("uuidv4");
const tasks = require("../models/tasks");

module.exports.createTask = (req, res) => {
  const { body } = req;
  tasks.push({ ...body, id: uuid(), isDone: false });

  res.status(201).send(tasks[tasks.length - 1]);
};

module.exports.getTasks = (req, res) => {
  res.status(200).send(tasks);
};

module.exports.getTaskById = (req, res) => {
  const { id } = req.params;

  const foundTask = tasks.find((t) => t.id === id);
  if (!foundTask) {
    return res.status(404).send("Task not found");
  }
  res.status(200).send(foundTask);
};

module.exports.updateTaskById = (req, res) => {
  const {
    body,
    params: { id },
  } = req;

  const foundTaskIndex = tasks.findIndex((t) => t.id === id);
  if (foundTaskIndex === -1) {
    return res.status(404).send("Task not found");
  }

  tasks[foundTaskIndex] = { ...tasks[foundTaskIndex], ...body };
  res.status(200).send(tasks[foundTaskIndex]);
};

module.exports.deleteTaskById = (req, res) => {
  const { id } = req.params;

  const foundTaskIndex = tasks.findIndex((t) => t.id === id);
  if (foundTaskIndex === -1) {
    return res.status(404).send("Task not found");
  }
  tasks.splice(foundTaskIndex, 1);
  res.status(204).send();
};
