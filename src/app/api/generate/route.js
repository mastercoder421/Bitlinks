import getClientPromise from "../../../../lib/mongodb";

function normalizeUrl(rawUrl) {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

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

export async function POST(request) {
  try {
    const body = await request.json();
    const normalizedUrl = normalizeUrl(
      typeof body?.url === "string" ? body.url : ""
    );
    const shorturl =
      typeof body?.shorturl === "string" ? body.shorturl.trim() : "";

    if (!normalizedUrl) {
      return Response.json(
        {
          success: false,
          error: true,
          message: "Please enter a valid URL (e.g. https://example.com).",
        },
        { status: 400 }
      );
    }

    if (!shorturl || shorturl.includes("/")) {
      return Response.json(
        {
          success: false,
          error: true,
          message: "Please enter a valid short alias without slashes (/).",
        },
        { status: 400 }
      );
    }

    const client = await getClientPromise();
    const db = client.db("bitlinks");
    const collection = db.collection("url");

    const existing = await collection.findOne({ shorturl });

    if (existing) {
      return Response.json(
        { success: false, error: true, message: "URL already exists!" },
        { status: 409 }
      );
    }

    await collection.insertOne({
      url: normalizedUrl,
      shorturl,
    });

    return Response.json(
      {
        success: true,
        error: false,
        shorturl,
        message: "URL generated successfully!",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/generate failed:", error);
    return Response.json(
      {
        success: false,
        error: true,
        message:
          "Server error while saving your URL. Please check MongoDB connection settings.",
      },
      { status: 500 }
    );
  }
}
