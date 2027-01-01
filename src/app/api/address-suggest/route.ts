import { NextResponse } from "next/server";

const CENSUS_URL =
  "https://geocoding.geo.census.gov/geocoder/locations/onelineaddress";

export async function GET(request: Request) {
  const query = new URL(request.url).searchParams.get("q")?.trim() ?? "";
  if (query.length < 8 || query.length > 120) {
    return NextResponse.json({ suggestions: [] });
  }

  const url = new URL(CENSUS_URL);
  url.searchParams.set("address", query);
  url.searchParams.set("benchmark", "Public_AR_Current");
  url.searchParams.set("format", "json");

  try {
    const response = await fetch(url, {
      headers: { Accept: "application/json" },
    });

    if (!response.ok) {
      return NextResponse.json({ suggestions: [] });
    }

    const payload = (await response.json()) as {
      result?: { addressMatches?: Array<{ matchedAddress?: string }> };
    };
    const suggestions = (payload.result?.addressMatches ?? [])
      .map((match) => match.matchedAddress?.trim())
      .filter((value): value is string => Boolean(value))
      .slice(0, 5);

    return NextResponse.json({ suggestions });
  } catch {
    return NextResponse.json({ suggestions: [] });
  }
}
