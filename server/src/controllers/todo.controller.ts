import type { Context } from "hono";
import { and, eq } from "drizzle-orm";
import { db, todos } from "../db";
import { sendResponse } from "../utils";

export const getTodos = async (c: Context) => {
	try {
		const payload = c.get("jwtPayload");
		const userId = payload.sub as number;

		const userTodos = await db.select().from(todos).where(eq(todos.userId, userId));
		return sendResponse(c, 200, "Todos fetched successfully", userTodos);
	} catch (error: any) {
		return sendResponse(c, 500, error.message);
	}
};

export const getTodoById = async (c: Context) => {
	try {
		const payload = c.get("jwtPayload");
		const userId = payload.sub as number;
		const todoId = parseInt(c.req.param("id"), 10);

		if (isNaN(todoId)) {
			return sendResponse(c, 400, "Invalid todo ID");
		}

		const todo = await db.select().from(todos).where(and(eq(todos.id, todoId), eq(todos.userId, userId)));

		if (todo.length === 0) {
			return sendResponse(c, 404, "Todo not found");
		}

		return sendResponse(c, 200, "Todo fetched successfully", todo[0]!);
	} catch (error: any) {
		return sendResponse(c, 500, error.message);
	}
};

export const createTodo = async (c: Context) => {
	try {
		const payload = c.get("jwtPayload");
		const userId = payload.sub as number;
		const body = await c.req.json();

		if (!body.title) {
			return sendResponse(c, 400, "Title is required");
		}

		const newTodo = await db.insert(todos).values({
			userId,
			title: body.title,
			description: body.description || null,
		}).returning();

		return sendResponse(c, 201, "Todo created successfully", newTodo[0]!);
	} catch (error: any) {
		return sendResponse(c, 500, error.message);
	}
};

export const updateTodo = async (c: Context) => {
	try {
		const payload = c.get("jwtPayload");
		const userId = payload.sub as number;
		const todoId = parseInt(c.req.param("id"), 10);
		const body = await c.req.json();

		if (isNaN(todoId)) {
			return sendResponse(c, 400, "Invalid todo ID");
		}

		const updatedTodo = await db.update(todos)
			.set({
				title: body.title,
				description: body.description,
				isCompleted: body.isCompleted,
				updatedAt: new Date(),
			})
			.where(and(eq(todos.id, todoId), eq(todos.userId, userId)))
			.returning();

		if (updatedTodo.length === 0) {
			return sendResponse(c, 404, "Todo not found");
		}

		return sendResponse(c, 200, "Todo updated successfully", updatedTodo[0]!);
	} catch (error: any) {
		return sendResponse(c, 500, error.message);
	}
};

export const deleteTodo = async (c: Context) => {
	try {
		const payload = c.get("jwtPayload");
		const userId = payload.sub as number;
		const todoId = parseInt(c.req.param("id"), 10);

		if (isNaN(todoId)) {
			return sendResponse(c, 400, "Invalid todo ID");
		}

		const deletedTodo = await db.delete(todos)
			.where(and(eq(todos.id, todoId), eq(todos.userId, userId)))
			.returning();

		if (deletedTodo.length === 0) {
			return sendResponse(c, 404, "Todo not found");
		}

		return sendResponse(c, 200, "Todo deleted successfully", deletedTodo[0]!);
	} catch (error: any) {
		return sendResponse(c, 500, error.message);
	}
};
