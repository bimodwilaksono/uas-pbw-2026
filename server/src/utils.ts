import type { Context } from "hono";
import type { StatusCode } from "hono/utils/http-status";
import type { ApiResponse } from "shared";

/**
 * Utility to send standardized API responses
 */
export function sendResponse<T = null>(
	c: Context,
	status: StatusCode,
	message: string,
	result: T | null = null
) {
	const data: ApiResponse<T> = {
		message,
		status,
		result,
	};
	return c.json(data, status as any);
}
