const yup = require("yup");

const BODY_VALIDATION_SCHEMA = yup.string().trim().min(6).max(48);
const DEADLINE_VALIDATION_SCHEMA = yup
  .string()
  .trim()
  .length(10)
  .matches(
    /^(0[1-9]|[12]\d|3[01])-(0[1-9]|1[0-2])-\d{4}$/,
    "Deadline must be dd-mm-yyyy",
  );

module.exports.CREATE_TASK_VALIDATION_SCHEMA = yup.object({
  body: BODY_VALIDATION_SCHEMA.required(),
  deadline: DEADLINE_VALIDATION_SCHEMA.required(),
});

module.exports.UPDATE_TASK_VALIDATION_SCHEMA = yup.object({
  body: BODY_VALIDATION_SCHEMA,
  deadline: DEADLINE_VALIDATION_SCHEMA,
  isDone: yup.boolean(),
});
