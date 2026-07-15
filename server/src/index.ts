import { Hono } from "hono";
import { cors } from "hono/cors";
import type { ApiResponse } from "shared";
import { db, users } from "./db";

const app = new Hono();

app.use(cors());

app.get("/", (c) => {
	return c.text("Hello Hono!");
});

app.get("/hello", async (c) => {
	const data: ApiResponse = {
		message: "Hello BHVR!",
		success: true,
	};

	return c.json(data, { status: 200 });
});

// GET all users from database
app.get("/users", async (c) => {
	try {
		const allUsers = await db.select().from(users);
		return c.json({ success: true, data: allUsers });
	} catch (error: any) {
		return c.json({ success: false, error: error.message }, 500);
	}
});

// POST create a user in database
app.post("/users", async (c) => {
	try {
		const body = await c.req.json();
		if (!body.name || !body.email) {
			return c.json({ success: false, error: "Name and email are required" }, 400);
		}

		const newUser = await db.insert(users).values({
			name: body.name,
			email: body.email,
		}).returning();

		return c.json({ success: true, data: newUser[0] }, 201);
	} catch (error: any) {
		return c.json({ success: false, error: error.message }, 500);
	}
});

export default app;
