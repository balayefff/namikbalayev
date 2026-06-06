import { NextResponse } from "next/server";
import { createSession, passwordMatches, setSessionCookie } from "@/lib/auth";

export async function POST(request: Request) {
  const { password } = await request.json();

  if (!passwordMatches(password)) {
    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
  }

  const token = createSession();
  setSessionCookie(token);

  return NextResponse.json({ ok: true });
}
