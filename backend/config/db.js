import dotenv from "dotenv";
import pg from "pg";

dotenv.config();

const { Pool } = pg;
const { PGHOST, PGDATABASE, PGUSER, PGPASSWORD, PGPORT } = process.env;

export const pool = new Pool({
  user: PGUSER,
  host: PGHOST,
  database: PGDATABASE,
  password: PGPASSWORD,
  port: PGPORT || 5432,
});

