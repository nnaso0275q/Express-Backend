import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import { connectDB } from "./db/mongodb.js";
import { createTodo } from "./controller/todo.js";
import cors from "cors";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
app.get("/", (_, res) => {
  res.send("Hello motherfucker server is running bitch");
});
app.post("/todo", createTodo);

app.listen(3000, async () => {
  await connectDB();
  console.log(`Server is running on 3000`);
});
