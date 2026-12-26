import clientPromise from "../../../lib/mongodb";
import { NextResponse } from "next/server";

export async function GET(request, { params }) {
    const { shorturl } = await params;

    const client = await clientPromise;
    const db = client.db("bitlinks");
    const collection = db.collection("url");

    const result = await collection.findOne({
        shorturl: shorturl
    });

    if (result) {
        return NextResponse.redirect(result.url);
    }

    return NextResponse.redirect(new URL("/", request.url));
}