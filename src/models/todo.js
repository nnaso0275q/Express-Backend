import { Schema, model } from "mongoose";
const Todo = new Schema({
  title: { type: String, required: true },
});

const Newtodo = model("Todo", Todo);
