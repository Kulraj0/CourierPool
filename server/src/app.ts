import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { api } from "./routes/api.js";
import { errorHandler } from "./middleware/error.js";

export const app = express();
app.use(cors({ origin: process.env.CLIENT_URL ?? "http://localhost:3000", credentials: true }));
app.use(express.json({ limit: "1mb" }));
app.use(cookieParser());
app.get("/api/health", (_req, res) => res.json({ success: true, data: { status: "ok" } }));
app.use("/api", api);
app.use((_req, res) => res.status(404).json({ success: false, message: "Route not found" }));
app.use(errorHandler);
