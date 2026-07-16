import type { Context } from "hono";
import { sign } from "hono/jwt";
import { eq } from "drizzle-orm";
import { ONE_DAY_IN_SEC } from "shared";
import { db, users } from "../db";
import { sendResponse } from "../utils";

export const signup = async (c: Context) => {
	try {
		const body = await c.req.json();
		if (!body.name || !body.email || !body.password) {
			return sendResponse(c, 400, "Name, email, and password are required");
		}

		// Check if user exists
		const existingUser = await db.select({ id: users.id }).from(users).where(eq(users.email, body.email));
		if (existingUser.length > 0) {
			return sendResponse(c, 409, "User already exists");
		}

		// Hash password using Bun's native hashing
		const hashedPassword = await Bun.password.hash(body.password);

		// Insert user
		const newUserArray = await db.insert(users).values({
			name: body.name,
			email: body.email,
			password: hashedPassword,
		}).returning({
			id: users.id,
			name: users.name,
			email: users.email,
		});

		const user = newUserArray[0]!;

		// Generate JWT
		const payload = {
			sub: user.id,
			role: "user",
			exp: Math.floor(Date.now() / 1000) + 7 * ONE_DAY_IN_SEC, // Token expires in 7 days
		};
		const token = await sign(payload, process.env.JWT_SECRET!);

		return sendResponse(c, 201, "Signup successful", { user, token });
	} catch (error: any) {
		return sendResponse(c, 500, error.message);
	}
};

export const login = async (c: Context) => {
	try {
		const body = await c.req.json();
		if (!body.email || !body.password) {
			return sendResponse(c, 400, "Email and password are required");
		}

		// Check if user exists
		const existingUser = await db.select({
			id: users.id,
			name: users.name,
			email: users.email,
			password: users.password,
		}).from(users).where(eq(users.email, body.email));
		if (existingUser.length === 0) {
			return sendResponse(c, 401, "Invalid credentials");
		}

		const user = existingUser[0]!;

		// Verify password using Bun's native hashing
		const isMatch = await Bun.password.verify(body.password, user.password);
		if (!isMatch) {
			return sendResponse(c, 401, "Invalid credentials");
		}

		// Generate JWT
		const payload = {
			sub: user.id,
			role: "user",
			exp: Math.floor(Date.now() / 1000) + 7 * ONE_DAY_IN_SEC, // Token expires in 7 days
		};
		const token = await sign(payload, process.env.JWT_SECRET!);

		// Remove password from response
		const { password, ...userWithoutPassword } = user;

		return sendResponse(c, 200, "Login successful", { user: userWithoutPassword, token });
	} catch (error: any) {
		return sendResponse(c, 500, error.message);
	}
};
