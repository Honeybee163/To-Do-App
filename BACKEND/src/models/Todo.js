import { Schema, model } from "mongoose";

//create schema
const TodoSchema = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    completed: {
      type: Boolean,
      default: false,
    },
    dueDate: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

//create model
const Todo = model("Todo", TodoSchema);

export default Todo;
