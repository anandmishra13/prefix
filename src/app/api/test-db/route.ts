import { NextRequest, NextResponse } from "next/server";
import { Pool } from "pg";

// It's recommended to store your connection string in an environment variable.
const connectionString = process.env.DATABASE_URL;
// Create a single Pool instance for the entire app
const pool = new Pool({
  connectionString,
  ssl: { rejectUnauthorized: false },
});

export async function GET(req: NextRequest) {
  try {
    console.log("Testing database connection...", req);
    const client = await pool.connect();
    const result = await client.query("SELECT NOW()");
    client.release();

    return NextResponse.json(
      {
        success: true,
        message: "Database connection successful!",
        data: result.rows[0],
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("DB connection error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Database connection failed",
        error: error instanceof Error ? error.message : error,
      },
      { status: 500 },
    );
  }
}

// Optionally, handle cleanup on app shutdown
process.on("SIGINT", async () => {
  await pool.end();
  process.exit();
});
process.on("SIGTERM", async () => {
  await pool.end();
  process.exit();
});
