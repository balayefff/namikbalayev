import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/auth";
import { readContent, writeContent } from "@/lib/data";

export async function GET() {
  return NextResponse.json(readContent());
}

export async function PUT(request: Request) {
  if (!isAdminRequest()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const payload = await request.json();
  writeContent(payload);

  return NextResponse.json({ ok: true });
}
