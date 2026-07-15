import { Hono } from "hono";
import { cors } from "hono/cors";
import { logger } from 'hono/logger';
import { db, users } from "./db";
import { sendResponse } from "./utils";
import authRoutes from "./routes/auth.route";
import todoRoutes from "./routes/todo.route";

const app = new Hono();

app.use(logger());
app.use(cors());

app.get("/", (c) => {
	return c.text("Hello Hono!");
});

app.get("/hello", async (c) => {
	return sendResponse(c, 200, "Hello BHVR!");
});

// GET all users from database
app.get("/users", async (c) => {
	try {
		const allUsers = await db.select().from(users);
		return sendResponse(c, 200, "Users fetched successfully", allUsers);
	} catch (error: any) {
		return sendResponse(c, 500, error.message);
	}
});

// API ROUTES
app.route("/auth", authRoutes);
app.route("/todos", todoRoutes);

export default app;
