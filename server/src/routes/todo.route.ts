import { Hono } from "hono";
import { jwt } from "hono/jwt";
import {
	getTodos,
	getTodoById,
	createTodo,
	updateTodo,
	deleteTodo,
} from "../controllers/todo.controller";

const todoRoutes = new Hono();

// Apply JWT Authentication middleware to all routes in this group
todoRoutes.use("/*", jwt({
	secret: process.env.JWT_SECRET as string,
}));

todoRoutes.get("/", getTodos);
todoRoutes.post("/", createTodo);
todoRoutes.get("/:id", getTodoById);
todoRoutes.patch("/:id", updateTodo);
todoRoutes.delete("/:id", deleteTodo);

export default todoRoutes;
