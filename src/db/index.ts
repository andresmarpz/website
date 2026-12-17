import { neon } from "@neondatabase/serverless";
import { config } from "dotenv";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";

config({ path: ".env" });

const url = process.env.STORAGE_DATABASE_URL;
export const db = url ? drizzle({ client: neon(url), schema }) : null;
