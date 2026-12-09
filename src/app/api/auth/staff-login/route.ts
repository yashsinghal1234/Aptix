import { NextResponse } from "next/server";
import { staffLoginAction } from "@/app/actions/auth";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
    }

    const formData = new FormData();
    formData.set("email", String(body.email || ""));
    formData.set("password", String(body.password || ""));
    if (body.rememberMe) {
      formData.set("rememberMe", "true");
    }

    const result = await staffLoginAction(formData);
    if (result && "error" in result && result.error) {
      return NextResponse.json(result, { status: 401 });
    }

    return NextResponse.json(result);
  } catch (err: any) {
    console.error("[/api/auth/staff-login] error:", err);
    return NextResponse.json(
      { error: err?.message || "Authentication failed. Please try again." },
      { status: 500 }
    );
  }
}
