import express from "express";
import {Auth} from "../middlewares/Auth.js";
import {getAllTodos,createTodo,deleteTodo,updateTodo} from "../controllers/TodoController.js";
let router = express.Router();



//get all todos of logged in user
router.get('/api/todos',Auth,getAllTodos)

//create todo for logged in user
router.post('/api/todos',Auth,createTodo)

//delete todo for logged in user
router.delete('/api/todos/:id',Auth,deleteTodo)

//update todo for logged in user
router.put('/api/todos/:id',Auth,updateTodo)


export default router;