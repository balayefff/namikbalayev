import crypto from "crypto";
import { cookies } from "next/headers";

const SESSION_COOKIE = "atelier_session";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "admin123";
const AUTH_SECRET = process.env.AUTH_SECRET || "local-dev-secret";

const sign = (value: string) => {
  return crypto.createHmac("sha256", AUTH_SECRET).update(value).digest("hex");
};

export const createSession = () => {
  const payload = `admin:${Date.now()}`;
  const token = `${payload}.${sign(payload)}`;
  return token;
};

export const verifySession = (token?: string | null) => {
  if (!token) return false;
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return false;
  return sign(payload) === signature;
};

export const passwordMatches = (password: string) => password === ADMIN_PASSWORD;

export const setSessionCookie = (token: string) => {
  cookies().set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/"
  });
};

export const clearSessionCookie = () => {
  cookies().set(SESSION_COOKIE, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 0
  });
};

export const isAdminRequest = () => {
  const token = cookies().get(SESSION_COOKIE)?.value;
  return verifySession(token);
};
