import { NextResponse } from "next/server";
import { portfolio } from "@/data/portfolio";
import { fetchGitHubSnapshot } from "@/lib/github";

export async function GET() {
  const snapshot = await fetchGitHubSnapshot(portfolio.identity.githubUsername);
  const cacheHeader =
    snapshot.status === "ok"
      ? "public, s-maxage=1800, stale-while-revalidate=3600"
      : "no-store";

  return NextResponse.json(snapshot, {
    headers: {
      "Cache-Control": cacheHeader,
    },
  });
}
