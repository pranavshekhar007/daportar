import { NextResponse } from "next/server";
import { queryCategories } from "@/lib/catalogQueries";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET() {
  try {
    const data = await queryCategories();
    return NextResponse.json({ data });
  } catch (err) {
    console.error("[api/categories]", err);
    return NextResponse.json(
      { error: "Failed to list categories" },
      { status: 500 },
    );
  }
}
