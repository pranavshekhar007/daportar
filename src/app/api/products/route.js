import { NextResponse } from "next/server";
import { queryProductsList } from "@/lib/catalogQueries";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const categorySlug = searchParams.get("categorySlug") ?? undefined;
    const page = searchParams.get("page") ?? "1";
    const limit = searchParams.get("limit") ?? "12";
    const q = searchParams.get("q") ?? undefined;

    const body = await queryProductsList({ categorySlug, page, limit, q });
    return NextResponse.json(body);
  } catch (err) {
    console.error("[api/products]", err);
    return NextResponse.json(
      { error: "Failed to list products" },
      { status: 500 },
    );
  }
}
