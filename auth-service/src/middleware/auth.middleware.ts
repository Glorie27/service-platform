import type { NextFunction, Request, Response } from "express";
import { verifyAccessToken } from "../utils/token.js";

export function requireAuth(req: Request, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    res.status(401).json({ message: "Missing or invalid Authorization header" });
    return;
  }

  const token = authHeader.slice("Bearer ".length);

  try {
    const payload = verifyAccessToken(token);
    // Store the entire payload on req.user
    req.user = payload as any;
    next();
  } catch (error) {
    res.status(401).json({ message: "Invalid or expired token" });
  }
}
