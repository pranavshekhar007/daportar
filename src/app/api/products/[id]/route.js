import { NextResponse } from "next/server";
import { queryProductById } from "@/lib/catalogQueries";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET(_request, { params }) {
  try {
    const { id } = await params;
    const result = await queryProductById(id);
    if (result.error) {
      return NextResponse.json(
        { error: result.error },
        { status: result.status },
      );
    }
    return NextResponse.json(result);
  } catch (err) {
    console.error("[api/products/[id]]", err);
    return NextResponse.json(
      { error: "Failed to fetch product" },
      { status: 500 },
    );
  }
}
