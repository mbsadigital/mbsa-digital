import { NextResponse } from "next/server";
import { createReview, getReviews, isAdminRequest, type ReviewRecord } from "@/lib/reviewsStore";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const wantAdmin = url.searchParams.get("admin") === "1";
  const reviews = await getReviews();

  if (wantAdmin && isAdminRequest(req)) {
    return NextResponse.json({ success: true, reviews });
  }

  // Public endpoint returns approved reviews without exposing private email addresses
  const publicReviews = reviews
    .filter((r) => r.approved !== false)
    .map(({ email: _email, ...rest }) => rest);

  return NextResponse.json({ success: true, reviews: publicReviews });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const email = typeof body?.email === "string" ? body.email.trim() : "";
    const description = typeof body?.description === "string" ? body.description.trim() : "";
    const parsedRating = Number(body?.rating);

    if (!name || !email || !description) {
      return NextResponse.json(
        { success: false, error: "Please fill in your name, email, star rating, and review." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { success: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const rating = Number.isFinite(parsedRating)
      ? Math.min(5, Math.max(1, Math.round(parsedRating)))
      : 5;

    const newReview: ReviewRecord = {
      id: `rev_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      name,
      email,
      rating,
      description,
      approved: true,
      createdAt: new Date().toISOString(),
    };

    await createReview(newReview);

    const { email: _email, ...publicReview } = newReview;
    return NextResponse.json(
      {
        success: true,
        review: publicReview,
        message: "Thank you for your review!",
      },
      { status: 201 }
    );
  } catch (err: unknown) {
    console.error("Error submitting review:", err);
    const code = (err as { code?: string })?.code;
    if (code === "EROFS" || code === "EACCES" || code === "EPERM") {
      return NextResponse.json(
        {
          success: false,
          error:
            "Review database is not configured for production yet. Please set MONGODB_URI or KV_REST_API_URL in Vercel Environment Variables.",
        },
        { status: 503 }
      );
    }
    return NextResponse.json(
      { success: false, error: "Could not save review. Please try again." },
      { status: 500 }
    );
  }
}
