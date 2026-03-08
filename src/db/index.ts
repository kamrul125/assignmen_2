import { Pool } from "pg";
import dotenv from "dotenv";

dotenv.config();

export const pool = new Pool({
  connectionString: process.env.CONNECTION_STRING,
  ssl: {
    rejectUnauthorized: false, // SSL certificate ignore করবে
  },
});

pool
  .connect()
  .then(() => console.log("Database connected successfully"))
  .catch((err) => console.error("DB connection error:", err));
