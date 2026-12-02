import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const envPath = path.resolve(process.cwd(), ".env");

if (fs.existsSync(envPath)) {
  process.loadEnvFile(envPath);
}

export const ENV = {
  PORT: process.env.PORT,
  MONGODB: process.env.MONGODB,
};