import joi from "joi";

//create todo validation
export const CreateTodoValidation = joi.object({
  title: joi.string().required(),
  completed: joi.boolean().default(false),
  dueDate: joi.date().required(),
});


//update todo validation - make fields optional for partial updates
export const UpdateTodoValidation = joi.object({
  title: joi.string().optional(),
  completed: joi.boolean().optional(),
  dueDate: joi.date().optional(),
});

