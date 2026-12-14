import fs from "fs";
import path from "path";

export interface ReviewRecord {
  id: string;
  name: string;
  email: string;
  rating: number;
  description: string;
  approved: boolean;
  createdAt: string;
}

const DATA_DIR = path.join(process.cwd(), "data");
const REVIEWS_FILE = path.join(DATA_DIR, "reviews.json");

export function readReviews(): ReviewRecord[] {
  try {
    if (!fs.existsSync(REVIEWS_FILE)) {
      return [];
    }
    const raw = fs.readFileSync(REVIEWS_FILE, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    console.error("Error reading reviews:", err);
    return [];
  }
}

export function writeReviews(reviews: ReviewRecord[]): void {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(REVIEWS_FILE, JSON.stringify(reviews.slice(0, 500), null, 2));
  } catch (err) {
    console.error("Error writing reviews:", err);
  }
}

export function isAdminRequest(req: Request): boolean {
  const adminSecret = process.env.ADMIN_SECRET_KEY || "admin123";
  const headerKey = req.headers.get("x-admin-key");
  const authHeader = req.headers.get("authorization");
  const bearerToken = authHeader?.startsWith("Bearer ") ? authHeader.slice(7).trim() : null;
  return headerKey === adminSecret || bearerToken === adminSecret;
}
