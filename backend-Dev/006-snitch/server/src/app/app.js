import express from "express";
import connectDB from "../config/db.js";
import authRouter from "../routes/auth.routes.js";

await connectDB()

const app = express()
app.use(express.json())

app.use("/api/auth", authRouter)

export default app