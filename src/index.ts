import { Pool } from "pg"
import { env } from "./config/env"

const pool = new Pool({
	connectionString: env.DATABASE_URL,
})

const checkConnection = async () => {
	try {
		const result = await pool.query("SELECT NOW()")

		console.log("Database connected successfully!")
		console.log("Current time:", result.rows[0].now)
	} catch (error) {
		console.error("Database connection failed:", error)
	} finally {
		await pool.end()
	}
}

checkConnection()