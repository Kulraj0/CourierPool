import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { prisma } from "../config/prisma.js";

export async function requireAuth(req: Request, res: Response, next: NextFunction) {
  try {
    const token = req.cookies?.courierpool_token as string | undefined;
    if (!token) return res.status(401).json({ success: false, message: "Please sign in to continue" });
    const payload = jwt.verify(token, process.env.JWT_SECRET!) as { sub: string };
    const user = await prisma.user.findUnique({ where: { id: payload.sub } });
    if (!user) return res.status(401).json({ success: false, message: "Session is no longer valid" });
    req.user = user; next();
  } catch { return res.status(401).json({ success: false, message: "Session is no longer valid" }); }
}

export function requireAdmin(req: Request, res: Response, next: NextFunction) {
  if (req.user?.role !== "ADMIN") return res.status(403).json({ success: false, message: "Admin access required" });
  next();
}
