import { NextResponse } from "next/server";

export async function GET() {
  // Dummy signout endpoint
  return NextResponse.json({ message: "Signed out" });
}