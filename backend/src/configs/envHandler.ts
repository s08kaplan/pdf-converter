import process from "node:process"

process.loadEnvFile(".env")

export const ENV = {
  PORT:process.env.PORT,
  MONGODB:process.env.MONGODB
}