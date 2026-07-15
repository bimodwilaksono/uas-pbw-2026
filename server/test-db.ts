import postgres from "postgres";

const url = process.env.DATABASE_URL || "postgresql://admin:admin123@45.127.32.134:5432/pbw";
console.log("Connecting to:", url);

const sql = postgres(url, { max: 1, connect_timeout: 5 });

async function main() {
	try {
		const result = await sql`SELECT 1 as connection_test`;
		console.log("Success:", result);
	} catch (err) {
		console.error("Connection failed:", err);
	} finally {
		await sql.end();
	}
}

main();
