import getClientPromise from "../../../lib/mongodb";
import { NextResponse } from "next/server";

function getSafeRedirectUrl(rawUrl) {
  if (typeof rawUrl !== "string") return null;
  const trimmed = rawUrl.trim();
  const candidate = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;

  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

export async function GET(request, { params }) {
  try {
    const { shorturl } = await params;

    const client = await getClientPromise();
    const db = client.db("bitlinks");
    const collection = db.collection("url");

    const result = await collection.findOne({ shorturl });

    if (result) {
      const targetUrl = getSafeRedirectUrl(result.url);
      if (targetUrl) {
        return NextResponse.redirect(targetUrl);
      }
    }

    return NextResponse.redirect(new URL("/", request.url));
  } catch (error) {
    console.error("GET /[shorturl] failed:", error);
    return NextResponse.redirect(new URL("/", request.url));
  }
}
