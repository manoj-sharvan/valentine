import { NextResponse } from "next/server";
import { instagramPhotos } from "@/lib/instagram";

/**
 * INSTAGRAM API - STATIC FALLBACK MODE
 * (Ignoring external API calls as requested)
 */

export async function GET() {
  // We'll return our curated memories directly.
  // This ensures the frontend remains functional and dynamic
  // without relying on failing external scrapers.
  return NextResponse.json(instagramPhotos);
}
