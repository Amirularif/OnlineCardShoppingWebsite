import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";


// Only let's logged-in users through
export function requireAuth(req: Request, res: Response, next: NextFunction) {
    const token = req.headers.authorization?.split(" ")[1]; // just get the token

    if(!token) {
        res.status(401).json({ message: "Please login"});
        return;
    }

    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET!) as { userId: number };
        res.locals.userId = payload.userId;
    } catch {
        res.status(401).json({ message: "Invalid or expired token"});
        return;
    }

    next();
}