import { NextResponse } from "next/server";
import { portfolio } from "@/data/portfolio";
import { fetchGitHubSnapshot } from "@/lib/github";

export const revalidate = 1800;

export async function GET() {
  const snapshot = await fetchGitHubSnapshot(portfolio.identity.githubUsername);
  return NextResponse.json(snapshot, {
    headers: {
      "Cache-Control": "public, s-maxage=1800, stale-while-revalidate=3600",
    },
  });
}
