import "dotenv/config";
import { PrismaClient } from "../../generated/prisma/client.ts";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

// PostgreSQL connection pool
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// Prisma PostgreSQL adapter
const adapter = new PrismaPg(pool);

// Prisma Client instance
const prisma = new PrismaClient({
  adapter,
});

export default prisma;