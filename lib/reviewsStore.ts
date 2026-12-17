import fs from "fs";
import path from "path";
import mongoose, { Schema, type Model } from "mongoose";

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
const KV_KEY = "mbsa_reviews_v1";

function readSeedReviewsFromDisk(): ReviewRecord[] {
  try {
    if (!fs.existsSync(REVIEWS_FILE)) return [];
    const raw = fs.readFileSync(REVIEWS_FILE, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    console.error("Error reading reviews.json:", err);
    return [];
  }
}

function writeReviewsToDisk(reviews: ReviewRecord[]): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(REVIEWS_FILE, JSON.stringify(reviews.slice(0, 500), null, 2));
}

function getKvConfig(): { url: string; token: string } | null {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (url && token) {
    return { url: url.replace(/\/+$/, ""), token };
  }
  return null;
}

function getMongoUri(): string | null {
  const candidates = [
    process.env.mbsa_reviews_v1_MONGODB_URI,
    process.env.MBSA_REVIEWS_V1_MONGODB_URI,
    process.env.MONGODB_URI,
    ...Object.entries(process.env)
      .filter(([key]) => key.endsWith("_MONGODB_URI"))
      .map(([, val]) => val),
  ];

  for (const raw of candidates) {
    const uri = raw?.trim();
    if (!uri) continue;
    const isLocalUri = /mongodb(\+srv)?:\/\/(localhost|127\.0\.0\.1)/i.test(uri);
    if (process.env.VERCEL && isLocalUri) continue;
    return uri;
  }

  return null;
}

interface ReviewDoc {
  id: string;
  name: string;
  email: string;
  rating: number;
  description: string;
  approved: boolean;
  createdAt: string;
}

const ReviewSchema = new Schema<ReviewDoc>(
  {
    id: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true },
    email: { type: String, required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    description: { type: String, required: true },
    approved: { type: Boolean, default: true },
    createdAt: { type: String, required: true },
  },
  { versionKey: false }
);

function getReviewModel(): Model<ReviewDoc> {
  return (
    (mongoose.models.ClientReview as Model<ReviewDoc>) ||
    mongoose.model<ReviewDoc>("ClientReview", ReviewSchema)
  );
}

const globalForMongoose = globalThis as typeof globalThis & {
  __mbsaReviewsConn?: Promise<typeof mongoose>;
  __mbsaReviewsSeeded?: Promise<void>;
};

function deduplicateReviews(reviews: ReviewRecord[]): ReviewRecord[] {
  const seen = new Set<string>();
  return reviews.filter((r) => {
    if (!r?.id || seen.has(r.id)) return false;
    seen.add(r.id);
    return true;
  });
}

async function ensureMongoSeeded(Model: Model<ReviewDoc>): Promise<void> {
  if (!globalForMongoose.__mbsaReviewsSeeded) {
    globalForMongoose.__mbsaReviewsSeeded = (async () => {
      const count = await Model.countDocuments();
      if (count === 0) {
        const seed = readSeedReviewsFromDisk();
        if (seed.length > 0) {
          await Model.bulkWrite(
            seed.map((item) => ({
              updateOne: {
                filter: { id: item.id },
                update: { $setOnInsert: item },
                upsert: true,
              },
            })),
            { ordered: false }
          ).catch(() => {});
        }
      }
    })();
  }
  try {
    await globalForMongoose.__mbsaReviewsSeeded;
  } catch (err) {
    globalForMongoose.__mbsaReviewsSeeded = undefined;
    throw err;
  }
}

async function connectMongo(uri: string): Promise<void> {
  if (mongoose.connection.readyState === 1) return;
  if (!globalForMongoose.__mbsaReviewsConn) {
    globalForMongoose.__mbsaReviewsConn = mongoose.connect(uri, {
      bufferCommands: false,
      serverSelectionTimeoutMS: 5000,
    });
  }
  try {
    await globalForMongoose.__mbsaReviewsConn;
  } catch (err) {
    globalForMongoose.__mbsaReviewsConn = undefined;
    throw err;
  }
}

async function kvGetReviews(kv: { url: string; token: string }): Promise<ReviewRecord[] | null> {
  const res = await fetch(`${kv.url}/get/${encodeURIComponent(KV_KEY)}`, {
    headers: { Authorization: `Bearer ${kv.token}` },
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`KV get failed (${res.status})`);
  const data = (await res.json()) as { result?: string | ReviewRecord[] | null };
  if (data.result == null) return null;
  if (typeof data.result === "string") {
    const parsed = JSON.parse(data.result);
    return Array.isArray(parsed) ? parsed : [];
  }
  return Array.isArray(data.result) ? data.result : [];
}

async function kvSetReviews(
  kv: { url: string; token: string },
  reviews: ReviewRecord[]
): Promise<void> {
  const res = await fetch(kv.url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${kv.token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(["SET", KV_KEY, JSON.stringify(reviews.slice(0, 500))]),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`KV set failed (${res.status})`);
}

export async function getReviews(): Promise<ReviewRecord[]> {
  const kv = getKvConfig();
  if (kv) {
    try {
      const existing = await kvGetReviews(kv);
      if (existing !== null) return existing;
      const seed = readSeedReviewsFromDisk();
      if (seed.length > 0) await kvSetReviews(kv, seed);
      return seed;
    } catch (err) {
      console.error("KV readReviews error:", err);
    }
  }

  const mongoUri = getMongoUri();
  if (mongoUri) {
    try {
      await connectMongo(mongoUri);
      const Model = getReviewModel();
      await ensureMongoSeeded(Model);
      const docs = await Model.find({}, { _id: 0 }).sort({ createdAt: -1 }).limit(500).lean();
      return deduplicateReviews(docs as ReviewRecord[]);
    } catch (err) {
      console.error("MongoDB getReviews error:", err);
    }
  }

  return deduplicateReviews(readSeedReviewsFromDisk());
}

export async function createReview(review: ReviewRecord): Promise<void> {
  const kv = getKvConfig();
  if (kv) {
    const existing = (await kvGetReviews(kv)) ?? readSeedReviewsFromDisk();
    await kvSetReviews(kv, [review, ...existing]);
    return;
  }

  const mongoUri = getMongoUri();
  if (mongoUri) {
    await connectMongo(mongoUri);
    const Model = getReviewModel();
    await ensureMongoSeeded(Model);
    await Model.create(review);
    return;
  }

  const existing = readSeedReviewsFromDisk();
  writeReviewsToDisk([review, ...existing]);
}

export async function updateReviewById(
  id: string,
  approved?: boolean
): Promise<ReviewRecord | null> {
  const kv = getKvConfig();
  if (kv) {
    const reviews = (await kvGetReviews(kv)) ?? readSeedReviewsFromDisk();
    const idx = reviews.findIndex((r) => r.id === id);
    if (idx === -1) return null;
    const updated: ReviewRecord = {
      ...reviews[idx],
      approved: typeof approved === "boolean" ? approved : !reviews[idx].approved,
    };
    reviews[idx] = updated;
    await kvSetReviews(kv, reviews);
    return updated;
  }

  const mongoUri = getMongoUri();
  if (mongoUri) {
    await connectMongo(mongoUri);
    const Model = getReviewModel();
    const existing = await Model.findOne({ id }, { _id: 0 }).lean();
    if (!existing) return null;
    const nextApproved = typeof approved === "boolean" ? approved : !existing.approved;
    const updated = await Model.findOneAndUpdate(
      { id },
      { $set: { approved: nextApproved } },
      { new: true, projection: { _id: 0 } }
    ).lean();
    return (updated as ReviewRecord) || null;
  }

  const reviews = readSeedReviewsFromDisk();
  const idx = reviews.findIndex((r) => r.id === id);
  if (idx === -1) return null;
  const updated: ReviewRecord = {
    ...reviews[idx],
    approved: typeof approved === "boolean" ? approved : !reviews[idx].approved,
  };
  reviews[idx] = updated;
  writeReviewsToDisk(reviews);
  return updated;
}

export async function deleteReviewById(id: string): Promise<boolean> {
  const kv = getKvConfig();
  if (kv) {
    const reviews = (await kvGetReviews(kv)) ?? readSeedReviewsFromDisk();
    const filtered = reviews.filter((r) => r.id !== id);
    if (filtered.length === reviews.length) return false;
    await kvSetReviews(kv, filtered);
    return true;
  }

  const mongoUri = getMongoUri();
  if (mongoUri) {
    await connectMongo(mongoUri);
    const Model = getReviewModel();
    const res = await Model.deleteOne({ id });
    return (res.deletedCount ?? 0) > 0;
  }

  const reviews = readSeedReviewsFromDisk();
  const filtered = reviews.filter((r) => r.id !== id);
  if (filtered.length === reviews.length) return false;
  writeReviewsToDisk(filtered);
  return true;
}

export function isAdminRequest(req: Request): boolean {
  const adminSecret = process.env.ADMIN_SECRET_KEY || "admin123";
  const headerKey = req.headers.get("x-admin-key");
  const authHeader = req.headers.get("authorization");
  const bearerToken = authHeader?.startsWith("Bearer ") ? authHeader.slice(7).trim() : null;
  return headerKey === adminSecret || bearerToken === adminSecret;
}
