import { NextResponse } from "next/server";
import { queryHotDeals } from "@/lib/catalogQueries";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const limit = searchParams.get("limit");
    const body = await queryHotDeals(limit);
    return NextResponse.json(body);
  } catch (err) {
    console.error("[api/products/hot]", err);
    return NextResponse.json(
      { error: "Failed to load hot deals" },
      { status: 500 },
    );
  }
}
