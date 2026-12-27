import { Router } from "express";
import bcrypt from "bcryptjs";
import type { ResultSetHeader, RowDataPacket } from "mysql2";
import { db } from "../db.js";
import jwt from "jsonwebtoken";
import { requireAuth } from "../middleware/requireAuth.js";
import crypto from "node:crypto";

// Shape of user
interface User extends RowDataPacket {
  id: number;
  name: string;
  username: string;
  email: string;
  password_hash: string;
}

interface RefreshToken extends RowDataPacket {
    id: number;
    user_id: number;
}

const REFRESH_DAYS = 7;

// We save only a hash, so a stolen database can't be used to log in
function hashToken(token: string) {
  return crypto.createHash("sha256").update(token).digest("hex");
}

const router = Router();

// POST /api/auth/register -> register a user
router.post("/register", async (req, res) => {
    const { name, username, email, password } = req.body ?? {};

    if (typeof name !== "string" || name.trim() === "") {
        res.status(400).json({ message: "Name is required"});
        return;
    }

    if (typeof username !== "string" || !/^[a-zA-Z0-9]{3,20}$/.test(username)) {
        res.status(400).json({ message: "Username must be 3 to 20 letters, and not contain any special characters" });
    return;
    }

    if (typeof email !== "string" || email.trim() === "" || !email.includes("@")) {
        res.status(400).json({ message: "Please enter a valid email address"});
        return;
    }

    if (typeof password !== "string" || password.trim() === "" || password.length < 8) {
        res.status(400).json({ message: "Password must be at least 8 characters"});
        return;
    }

    if (!/[0-9]/.test(password)) {
        res.status(400).json({ message: "Password must contain at least one number" });
        return;
    }

    if (!/[^a-zA-Z0-9\s]/.test(password)) {
        res.status(400).json({ message: "Password must contain at least one special character" });
        return;
    }

    const passwordHash = await bcrypt.hash(password, 10);

    try {
        const [result] = await db.query<ResultSetHeader>(
            "INSERT INTO users (name, username, email, password_hash) VALUES (?, ?, ?, ?)",
            [name, username, email, passwordHash]
        );
        res.status(201).json({ id: result.insertId, name, username, email });
    } catch (error: any) {
        if (error.code === "ER_DUP_ENTRY") {
            res.status(409).json({ message: "Username or email is already taken"})
            return;
        }
        throw error; // any other problem: let Express handle it
    }
})

// POST /api/auth/login -> login is an email or a username
router.post("/login", async (req, res) => {
  const { login, password } = req.body ?? {};

  if (typeof login !== "string" || typeof password !== "string") {
    res.status(400).json({ message: "Please enter your login and password" });
    return;
  }

  const [users] = await db.query<User[]>(
    "SELECT * FROM users WHERE email = ? OR username = ?",
    [login, login] // one value for each ?
  );
  const user = users[0];

  if (!user || !(await bcrypt.compare(password, user.password_hash))) {
    res.status(401).json({ message: 'Wrong login credentials'})
    return;
  }

  const accessToken = jwt.sign({ userId: user.id }, process.env.JWT_SECRET!, { expiresIn: "15m" });
  const refreshToken = crypto.randomBytes(32).toString("hex");

  await db.query(
    "INSERT INTO refresh_tokens (user_id, token_hash, expires_at) VALUES (?, ?, NOW() + INTERVAL ? DAY)",
    [user.id, hashToken(refreshToken), REFRESH_DAYS]
  );

  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/api/auth",
    maxAge: REFRESH_DAYS * 24 * 60 * 60 * 1000, // 7 days in milliseconds
  });

  res.json({
    accessToken,
    user: { id: user.id, name: user.name, username: user.username, email: user.email },
  });

});

router.get("/me", requireAuth, async (req, res) => {
    const userId = res.locals.userId;
    const [users] = await db.query<User[]>("SELECT * FROM users WHERE id = ?", [userId]);
    const user = users[0];

    if(!user) {
        res.status(404).json({ message: "User not found"});
        return;
    }

    res.json({
        user: { id: user.id, name: user.name, username: user.username, email: user.email},
    })
})

// POST /api/auth/refresh -> get a new access token
router.post("/refresh", async (req, res) => {
  const refreshToken = req.cookies.refreshToken;

  if (typeof refreshToken !== "string") {
    res.status(401).json({ message: "Please login" });
    return;
  }

  const [tokens] = await db.query<RefreshToken[]>(
    "SELECT * FROM refresh_tokens WHERE token_hash = ? AND expires_at > NOW()",
    [hashToken(refreshToken)]
  );

  const savedToken = tokens[0];

  if (!savedToken) {
    res.status(401).json({ message: "Session expired, please login again"});
    return;
  }

  const accessToken = jwt.sign({ userId: savedToken.user_id }, process.env.JWT_SECRET!, { expiresIn: "15m" });
  res.json({ accessToken });

});

// POST /api/auth/logout -> end the session
router.delete("/logout", async (req, res) => {
  const refreshToken = req.cookies.refreshToken;

  if (typeof refreshToken === "string") {
    await db.query<RefreshToken[]> (
        "DELETE FROM refresh_tokens WHERE token_hash = ?",
        [hashToken(refreshToken)]
    );};

  res.clearCookie("refreshToken", { path: "/api/auth" });
  res.json({ message: "Logged out" });
});


export default router;