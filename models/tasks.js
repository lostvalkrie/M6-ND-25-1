const { uuid } = require("uuidv4");

const tasks = [
  { id: uuid(), body: "Buy something", deadline: "05-12-2026", isDone: false },
  {
    id: "14a38120-a623-4cb1-a596-9aec98438b65",
    body: "Do homework",
    deadline: "04-12-2026",
    isDone: false,
  },
];

module.exports = tasks;
