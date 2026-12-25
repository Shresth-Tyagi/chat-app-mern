import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";
import authRoutes from "./routes/auth.route.js";
import messageRoutes from "./routes/message.route.js";
import { connectDB } from "./lib/db.js";
import { app, server } from "./lib/socket.js";

dotenv.config();


const PORT = process.env.PORT || 5001;

app.use(express.json({ limit: "10mb" })); // profile pic / image base64 me badi hoti hai
app.use(cookieParser());
app.use(cors({
    origin: "http://localhost:5173", // frontend ka URL
    credentials: true,               // cookie (jwt) aane-jaane do
}));
app.use("/api/auth", authRoutes);
app.use("/api/messages", messageRoutes);

server.listen(PORT, () => {
    console.log("server is running on PORT:" + PORT);
    connectDB();
}); 