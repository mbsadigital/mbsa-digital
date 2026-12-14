import { NextResponse } from "next/server";
import { isAdminRequest, readReviews, writeReviews } from "@/lib/reviewsStore";

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!isAdminRequest(req)) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const body = await req.json().catch(() => ({}));
    const reviews = readReviews();
    const idx = reviews.findIndex((r) => r.id === id);

    if (idx === -1) {
      return NextResponse.json({ success: false, error: "Review not found" }, { status: 404 });
    }

    const updated = {
      ...reviews[idx],
      approved: typeof body?.approved === "boolean" ? body.approved : !reviews[idx].approved,
    };
    reviews[idx] = updated;
    writeReviews(reviews);

    return NextResponse.json({ success: true, review: updated });
  } catch (err) {
    console.error("Error updating review:", err);
    return NextResponse.json({ success: false, error: "Failed to update review" }, { status: 500 });
  }
}

export async function DELETE(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!isAdminRequest(req)) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const reviews = readReviews();
    const filtered = reviews.filter((r) => r.id !== id);

    if (filtered.length === reviews.length) {
      return NextResponse.json({ success: false, error: "Review not found" }, { status: 404 });
    }

    writeReviews(filtered);
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Error deleting review:", err);
    return NextResponse.json({ success: false, error: "Failed to delete review" }, { status: 500 });
  }
}
