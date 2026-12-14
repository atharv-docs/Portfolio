import { describe, expect, it } from "vitest";
import { computeLanguageBreakdown, fetchGitHubSnapshot } from "@/lib/github";

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });
}

describe("github integration loader", () => {
  it("computes percentage language breakdown from non-fork repos", () => {
    const breakdown = computeLanguageBreakdown([
      {
        name: "a",
        description: null,
        htmlUrl: "https://github.com/atharv-docs/a",
        language: "Python",
        stargazersCount: 2,
        forksCount: 0,
        updatedAt: "2026-10-01T00:00:00Z",
        fork: false,
      },
      {
        name: "b",
        description: null,
        htmlUrl: "https://github.com/atharv-docs/b",
        language: "Python",
        stargazersCount: 1,
        forksCount: 0,
        updatedAt: "2026-10-02T00:00:00Z",
        fork: false,
      },
      {
        name: "c",
        description: null,
        htmlUrl: "https://github.com/atharv-docs/c",
        language: "TypeScript",
        stargazersCount: 0,
        forksCount: 0,
        updatedAt: "2026-10-03T00:00:00Z",
        fork: false,
      },
      {
        name: "forked",
        description: null,
        htmlUrl: "https://github.com/atharv-docs/forked",
        language: "C++",
        stargazersCount: 10,
        forksCount: 0,
        updatedAt: "2026-10-04T00:00:00Z",
        fork: true,
      },
    ]);

    expect(breakdown).toEqual([
      { language: "Python", count: 2, percentage: 67 },
      { language: "TypeScript", count: 1, percentage: 33 },
    ]);
  });

  it("normalizes REST user, repos, and contributions into an ok snapshot", async () => {
    const mockFetch: typeof fetch = async (input) => {
      const url = String(input);
      if (url.endsWith("/users/atharv-docs")) {
        return jsonResponse({
          login: "atharv-docs",
          name: "Atharv Gupta",
          avatar_url: "https://avatars.githubusercontent.com/u/1?v=4",
          bio: "CS & AI student",
          followers: 12,
          following: 8,
          public_repos: 9,
          html_url: "https://github.com/atharv-docs",
        });
      }
      if (url.includes("/users/atharv-docs/repos")) {
        return jsonResponse([
          {
            name: "beatiq",
            description: "Wearable health monitor",
            html_url: "https://github.com/atharv-docs/beatiq",
            language: "Python",
            stargazers_count: 5,
            forks_count: 1,
            updated_at: "2026-11-10T10:00:00Z",
            fork: false,
          },
        ]);
      }
      if (url.includes("github-contributions-api")) {
        return jsonResponse({
          total: { lastYear: 42 },
          contributions: [
            { date: "2026-11-01", count: 3, level: 2 },
            { date: "2026-11-02", count: 0, level: 0 },
          ],
        });
      }
      return new Response("Not found", { status: 404 });
    };

    const snapshot = await fetchGitHubSnapshot("atharv-docs", {
      fetchImpl: mockFetch,
      bypassCache: true,
    });

    expect(snapshot.status).toBe("ok");
    expect(snapshot.profile?.followers).toBe(12);
    expect(snapshot.profile?.publicRepos).toBe(9);
    expect(snapshot.repos).toHaveLength(1);
    expect(snapshot.repos[0]?.name).toBe("beatiq");
    expect(snapshot.languages).toEqual([
      { language: "Python", count: 1, percentage: 100 },
    ]);
    expect(snapshot.contributions?.totalLastYear).toBe(42);
    expect(snapshot.contributions?.days).toHaveLength(2);
  });

  it("returns rate-limited status without fabricating stats when GitHub returns 403/429", async () => {
    const mockFetch: typeof fetch = async () =>
      jsonResponse({ message: "API rate limit exceeded" }, 403);

    const snapshot = await fetchGitHubSnapshot("atharv-docs", {
      fetchImpl: mockFetch,
      bypassCache: true,
    });

    expect(snapshot.status).toBe("rate-limited");
    expect(snapshot.profile).toBeNull();
    expect(snapshot.repos).toEqual([]);
    expect(snapshot.profileUrl).toBe("https://github.com/atharv-docs");
  });

  it("keeps status ok when only contributions service fails", async () => {
    const mockFetch: typeof fetch = async (input) => {
      const url = String(input);
      if (url.endsWith("/users/atharv-docs")) {
        return jsonResponse({
          login: "atharv-docs",
          name: "Atharv Gupta",
          avatar_url: "https://avatars.githubusercontent.com/u/1?v=4",
          bio: null,
          followers: 1,
          following: 1,
          public_repos: 2,
          html_url: "https://github.com/atharv-docs",
        });
      }
      if (url.includes("/users/atharv-docs/repos")) {
        return jsonResponse([]);
      }
      return new Response("Service unavailable", { status: 503 });
    };

    const snapshot = await fetchGitHubSnapshot("atharv-docs", {
      fetchImpl: mockFetch,
      bypassCache: true,
    });

    expect(snapshot.status).toBe("ok");
    expect(snapshot.profile?.login).toBe("atharv-docs");
    expect(snapshot.contributions).toBeNull();
  });

  it("returns error status on network throw without crashing", async () => {
    const mockFetch: typeof fetch = async () => {
      throw new Error("Network down");
    };

    const snapshot = await fetchGitHubSnapshot("atharv-docs", {
      fetchImpl: mockFetch,
      bypassCache: true,
    });

    expect(snapshot.status).toBe("error");
    expect(snapshot.profile).toBeNull();
    expect(snapshot.repos).toEqual([]);
  });

  it("supports GraphQL path when token is provided and falls back to stale cache on 403", async () => {
    const okFetch: typeof fetch = async () =>
      jsonResponse({
        data: {
          user: {
            login: "atharv-docs",
            name: "Atharv Gupta",
            avatarUrl: "https://avatars.githubusercontent.com/u/1?v=4",
            bio: "Builder",
            followers: { totalCount: 10 },
            following: { totalCount: 5 },
            repositories: {
              totalCount: 2,
              nodes: [
                {
                  name: "beatiq",
                  description: "Wearable",
                  url: "https://github.com/atharv-docs/beatiq",
                  primaryLanguage: { name: "Python" },
                  stargazerCount: 3,
                  forkCount: 0,
                  updatedAt: "2026-12-01T00:00:00Z",
                  isFork: false,
                },
              ],
            },
            contributionsCollection: {
              contributionCalendar: {
                totalContributions: 88,
                weeks: [
                  {
                    contributionDays: [
                      {
                        date: "2026-12-01",
                        contributionCount: 4,
                        contributionLevel: "THIRD_QUARTILE",
                      },
                    ],
                  },
                ],
              },
            },
          },
        },
      });

    const first = await fetchGitHubSnapshot("atharv-docs-gql-test", {
      fetchImpl: okFetch,
      token: "fake-token",
    });
    expect(first.status).toBe("ok");
    expect(first.contributions?.totalLastYear).toBe(88);

    // Expire cache artificially or force a fresh GraphQL 403 while cache holds stale entry
    const rateLimitedFetch: typeof fetch = async () =>
      jsonResponse({ message: "rate limit" }, 403);

    const fallback = await fetchGitHubSnapshot("atharv-docs-gql-test", {
      fetchImpl: rateLimitedFetch,
      token: "fake-token",
      forceRefresh: true,
    });
    expect(fallback.status).toBe("ok");
    expect(fallback.contributions?.totalLastYear).toBe(88);
  });
});
