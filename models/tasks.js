const { uuid } = require("uuidv4");

const tasks = [
  { id: uuid(), body: "Buy something", deadline: new Date(), isDone: false },
  {
    id: "14a38120-a623-4cb1-a596-9aec98438b65",
    body: "Do homework",
    deadline: new Date(),
    isDone: false,
  },
];

module.exports = tasks;
