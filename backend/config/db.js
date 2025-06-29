import dotenv from "dotenv";
import pg from "pg";

dotenv.config();

const { Pool } = pg;
const { PG_HOST, PG_DATABASE, PG_USER, PG_PASSWORD, PG_PORT } = process.env;

export const pool = new Pool({
  user: PG_USER,
  host: PG_HOST,
  database: PG_DATABASE,
  password: PG_PASSWORD,
  port: PG_PORT || 5432,
});

