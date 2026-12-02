import { connect } from "mongoose"
import { ENV } from "./envHandler.js"
import process from "node:process"

export const dbConnection = async ()=> {
  try {
  await connect(ENV.MONGODB!)
    console.log("MONGODB CONNECTED SUCCESSFULLY:)))")
  } catch (error) {
    console.error("MONGODB NOT CONNECTED!!!!",error)
    process.exit(1)
  }
}