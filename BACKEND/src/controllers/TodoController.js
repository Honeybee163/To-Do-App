import Todo from "../models/Todo.js";
import {
  CreateTodoValidation,
  UpdateTodoValidation,
} from "../vaidations/TodoValidation.js";

//get all todos
export function getAllTodos(req, res) {
  console.log('GET /api/todos - User:', req.user._id);
  let user = req.user;
  Todo.find({ user: user._id })
    .then((todos) => {
      console.log('Found todos:', todos.length);
      // Return empty array instead of 404 when no todos found
      res.status(200).json(todos);
    })
    .catch((err) => {
      console.error('Error fetching todos:', err);
      res.status(500).json(err);
    });
}


//create todo for logged in user
export function createTodo(req, res) {
  console.log('POST /api/todos - Body:', req.body);
  let validation = CreateTodoValidation.validate(req.body);
  if (validation.error) {
    console.error('Validation error:', validation.error.message);
    res.status(400).json(validation.error.message);
    return;
  }
  let user = req.user;
  let todo = new Todo({
    user,
    title: req.body.title,
    completed: req.body.completed || false,
    dueDate: req.body.dueDate,
  });
  todo
    .save()
    .then((todo) => {
      console.log('Todo created:', todo._id);
      res.status(201).json(todo);
    })
    .catch((err) => {
      console.error('Error creating todo:', err);
      res.status(500).json(err);
    });
}


//delete todo for logged in user
export async function deleteTodo(req, res) {
  try {
    console.log('DELETE /api/todos/:id - ID:', req.params.id);
    const user = req.user;
    const id = req.params.id;

    // Find the todo by ID and user
    const todo = await Todo.findOne({ _id: id, user: user._id });

    if (!todo) {
      return res.status(404).json({ message: "Todo not found" });
    }

    await todo.deleteOne();

    res.status(200).json({ message: "Todo deleted successfully", todo });
  } catch (err) {
    console.error('Error deleting todo:', err);
    res.status(500).json({ message: err.message });
  }
}

//update todo for logged in user
export async function updateTodo(req, res) {
  try {
    console.log('PUT /api/todos/:id - ID:', req.params.id, 'Body:', req.body);
    let validation = UpdateTodoValidation.validate(req.body);
    if (validation.error) {
      console.error('Validation error:', validation.error.message);
      res.status(400).json(validation.error.message);
      return;
    }
    const user = req.user;
    const id = req.params.id;

    // Find the todo by ID and user
    const todo = await Todo.findOne({ _id: id, user: user._id });

    if (!todo) {
      return res.status(404).json({ message: "Todo not found" });
    }

    // Build update object with only provided fields
    const updateData = {};
    if (req.body.title !== undefined) updateData.title = req.body.title;
    if (req.body.completed !== undefined) updateData.completed = req.body.completed;
    if (req.body.dueDate !== undefined) updateData.dueDate = req.body.dueDate;

    console.log('Update data:', updateData);

    // Update the todo
    await todo.updateOne(updateData);

    // Get the updated todo
    const updatedTodo = await Todo.findById(id);

    res.status(200).json({ message: "Todo updated successfully", todo: updatedTodo });
  } catch (err) {
    console.error('Error updating todo:', err);
    res.status(500).json({ message: err.message });
  }
}
