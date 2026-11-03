import jwt from "jsonwebtoken";
import { users } from "./data.js";

const JWT_SECRET = process.env.JWT_SECRET || "lab3-development-secret-change-me";

export function createToken(user) {
  return jwt.sign(
    { userId: user.id },
    JWT_SECRET,
    { expiresIn: "1h" }
  );
}

export function getUserFromToken(token) {
  if (!token) return null;

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    return users.find(user => user.id === decoded.userId) || null;
  } catch {
    return null;
  }
}

export function getUserFromAuthHeader(authHeader) {
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return null;
  }

  const token = authHeader.slice(7);
  return getUserFromToken(token);
}
