import type { ErrorRequestHandler } from "express";
import { ZodError } from "zod";

export const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  if (error instanceof ZodError) return res.status(400).json({ success: false, message: error.issues[0]?.message ?? "Invalid request" });
  if (error?.code === 11000) return res.status(409).json({ success: false, message: "That record already exists" });
  console.error(error);
  return res.status(500).json({ success: false, message: "Something went wrong" });
};
