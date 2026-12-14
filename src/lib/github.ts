export interface GitHubProfile {
  login: string;
  name: string | null;
  avatarUrl: string;
  bio: string | null;
  followers: number;
  following: number;
  publicRepos: number;
  htmlUrl: string;
}

export interface GitHubRepoSummary {
  name: string;
  description: string | null;
  htmlUrl: string;
  language: string | null;
  stargazersCount: number;
  forksCount: number;
  updatedAt: string;
  fork: boolean;
}

export interface LanguageBreakdownItem {
  language: string;
  count: number;
  percentage: number;
}

export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface ContributionCalendar {
  totalLastYear: number;
  days: ContributionDay[];
}

export interface GitHubSnapshot {
  status: "ok" | "rate-limited" | "error";
  username: string;
  profileUrl: string;
  fetchedAt: string;
  profile: GitHubProfile | null;
  repos: GitHubRepoSummary[];
  languages: LanguageBreakdownItem[];
  contributions: ContributionCalendar | null;
  message?: string;
}

interface CacheEntry {
  snapshot: GitHubSnapshot;
  expiresAt: number;
}

const CACHE_TTL_MS = 30 * 60 * 1000;
const cache = new Map<string, CacheEntry>();

export function computeLanguageBreakdown(
  repos: GitHubRepoSummary[]
): LanguageBreakdownItem[] {
  const counts = new Map<string, number>();
  for (const repo of repos) {
    if (repo.fork || !repo.language) continue;
    counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
  }

  const total = Array.from(counts.values()).reduce((sum, n) => sum + n, 0);
  if (total === 0) return [];

  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, 6)
    .map(([language, count]) => ({
      language,
      count,
      percentage: Math.round((count / total) * 100),
    }));
}

function clampContributionLevel(level: number): 0 | 1 | 2 | 3 | 4 {
  if (level <= 0) return 0;
  if (level === 1) return 1;
  if (level === 2) return 2;
  if (level === 3) return 3;
  return 4;
}

async function fetchContributionsViaPublicApi(
  username: string,
  fetchImpl: typeof fetch
): Promise<ContributionCalendar | null> {
  try {
    const res = await fetchImpl(
      `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`,
      { headers: { Accept: "application/json" } }
    );
    if (!res.ok) return null;
    const data = (await res.json()) as {
      total?: { lastYear?: number };
      contributions?: Array<{ date: string; count: number; level: number }>;
    };
    if (!Array.isArray(data.contributions)) return null;

    const days: ContributionDay[] = data.contributions.map((day) => ({
      date: day.date,
      count: day.count,
      level: clampContributionLevel(day.level),
    }));
    const computedTotal = days.reduce((sum, d) => sum + d.count, 0);

    return {
      totalLastYear:
        typeof data.total?.lastYear === "number" ? data.total.lastYear : computedTotal,
      days,
    };
  } catch {
    return null;
  }
}

interface GitHubGraphQLResponse {
  data?: {
    user?: {
      login: string;
      name: string | null;
      avatarUrl: string;
      bio: string | null;
      followers: { totalCount: number };
      following: { totalCount: number };
      repositories: {
        totalCount: number;
        nodes: Array<{
          name: string;
          description: string | null;
          url: string;
          primaryLanguage: { name: string } | null;
          stargazerCount: number;
          forkCount: number;
          updatedAt: string;
          isFork: boolean;
        }>;
      };
      contributionsCollection: {
        contributionCalendar: {
          totalContributions: number;
          weeks: Array<{
            contributionDays: Array<{
              date: string;
              contributionCount: number;
              contributionLevel: string;
            }>;
          }>;
        };
      };
    };
  };
}

function mapGraphQLLevel(level: string): 0 | 1 | 2 | 3 | 4 {
  switch (level) {
    case "FIRST_QUARTILE":
      return 1;
    case "SECOND_QUARTILE":
      return 2;
    case "THIRD_QUARTILE":
      return 3;
    case "FOURTH_QUARTILE":
      return 4;
    default:
      return 0;
  }
}

async function fetchViaGraphQL(
  username: string,
  token: string,
  fetchImpl: typeof fetch
): Promise<GitHubSnapshot | null> {
  const query = `
    query PortfolioGitHub($login: String!) {
      user(login: $login) {
        login
        name
        avatarUrl
        bio
        followers { totalCount }
        following { totalCount }
        repositories(first: 100, privacy: PUBLIC, orderBy: { field: UPDATED_AT, direction: DESC }) {
          totalCount
          nodes {
            name
            description
            url
            primaryLanguage { name }
            stargazerCount
            forkCount
            updatedAt
            isFork
          }
        }
        contributionsCollection {
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                date
                contributionCount
                contributionLevel
              }
            }
          }
        }
      }
    }
  `;

  const res = await fetchImpl("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      "User-Agent": "atharv-portfolio",
    },
    body: JSON.stringify({ query, variables: { login: username } }),
  });

  if (res.status === 403 || res.status === 429) {
    return {
      status: "rate-limited",
      username,
      profileUrl: `https://github.com/${username}`,
      fetchedAt: new Date().toISOString(),
      profile: null,
      repos: [],
      languages: [],
      contributions: null,
      message: "GitHub API rate limit reached. View repositories directly on GitHub.",
    };
  }

  if (!res.ok) return null;

  const json = (await res.json()) as GitHubGraphQLResponse;
  const user = json.data?.user;
  if (!user) return null;

  const repos: GitHubRepoSummary[] = user.repositories.nodes.map((node) => ({
    name: node.name,
    description: node.description,
    htmlUrl: node.url,
    language: node.primaryLanguage?.name ?? null,
    stargazersCount: node.stargazerCount,
    forksCount: node.forkCount,
    updatedAt: node.updatedAt,
    fork: node.isFork,
  }));

  const calendar = user.contributionsCollection.contributionCalendar;
  const days: ContributionDay[] = calendar.weeks.flatMap((week) =>
    week.contributionDays.map((day) => ({
      date: day.date,
      count: day.contributionCount,
      level: mapGraphQLLevel(day.contributionLevel),
    }))
  );

  return {
    status: "ok",
    username,
    profileUrl: `https://github.com/${username}`,
    fetchedAt: new Date().toISOString(),
    profile: {
      login: user.login,
      name: user.name,
      avatarUrl: user.avatarUrl,
      bio: user.bio,
      followers: user.followers.totalCount,
      following: user.following.totalCount,
      publicRepos: user.repositories.totalCount,
      htmlUrl: `https://github.com/${username}`,
    },
    repos: repos.filter((r) => !r.fork),
    languages: computeLanguageBreakdown(repos),
    contributions: {
      totalLastYear: calendar.totalContributions,
      days,
    },
  };
}

export async function fetchGitHubSnapshot(
  username = "atharv-docs",
  options?: {
    fetchImpl?: typeof fetch;
    token?: string;
    bypassCache?: boolean;
    forceRefresh?: boolean;
  }
): Promise<GitHubSnapshot> {
  const fetchImpl = options?.fetchImpl ?? fetch;
  const token = options?.token ?? process.env.GITHUB_TOKEN;
  const bypassCache = options?.bypassCache ?? false;
  const forceRefresh = options?.forceRefresh ?? false;
  const profileUrl = `https://github.com/${username}`;

  const cached = cache.get(username);
  if (!bypassCache && !forceRefresh && cached && cached.expiresAt > Date.now()) {
    return cached.snapshot;
  }

  try {
    if (token) {
      const gqlSnapshot = await fetchViaGraphQL(username, token, fetchImpl);
      if (gqlSnapshot) {
        if (gqlSnapshot.status === "ok" && !bypassCache) {
          cache.set(username, {
            snapshot: gqlSnapshot,
            expiresAt: Date.now() + CACHE_TTL_MS,
          });
        } else if (!bypassCache && cached) {
          return cached.snapshot;
        }
        return gqlSnapshot;
      }
    }

    const headers: HeadersInit = {
      Accept: "application/vnd.github+json",
      "User-Agent": "atharv-portfolio",
    };

    const [userRes, reposRes, contributions] = await Promise.all([
      fetchImpl(`https://api.github.com/users/${encodeURIComponent(username)}`, {
        headers,
      }),
      fetchImpl(
        `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=100`,
        { headers }
      ),
      fetchContributionsViaPublicApi(username, fetchImpl),
    ]);

    if (
      userRes.status === 403 ||
      userRes.status === 429 ||
      reposRes.status === 403 ||
      reposRes.status === 429
    ) {
      if (!bypassCache && cached) {
        return cached.snapshot;
      }
      return {
        status: "rate-limited",
        username,
        profileUrl,
        fetchedAt: new Date().toISOString(),
        profile: null,
        repos: [],
        languages: [],
        contributions: null,
        message:
          "GitHub API rate limit reached for unauthenticated requests. Visit the profile directly on GitHub.",
      };
    }

    if (!userRes.ok || !reposRes.ok) {
      if (!bypassCache && cached) {
        return cached.snapshot;
      }
      return {
        status: "error",
        username,
        profileUrl,
        fetchedAt: new Date().toISOString(),
        profile: null,
        repos: [],
        languages: [],
        contributions: null,
        message: "Unable to reach GitHub right now.",
      };
    }

    const userJson = (await userRes.json()) as {
      login: string;
      name: string | null;
      avatar_url: string;
      bio: string | null;
      followers: number;
      following: number;
      public_repos: number;
      html_url: string;
    };

    const reposJson = (await reposRes.json()) as Array<{
      name: string;
      description: string | null;
      html_url: string;
      language: string | null;
      stargazers_count: number;
      forks_count: number;
      updated_at: string;
      fork: boolean;
    }>;

    const allRepos: GitHubRepoSummary[] = Array.isArray(reposJson)
      ? reposJson.map((repo) => ({
          name: repo.name,
          description: repo.description,
          htmlUrl: repo.html_url,
          language: repo.language,
          stargazersCount: repo.stargazers_count,
          forksCount: repo.forks_count,
          updatedAt: repo.updated_at,
          fork: repo.fork,
        }))
      : [];

    const snapshot: GitHubSnapshot = {
      status: "ok",
      username,
      profileUrl,
      fetchedAt: new Date().toISOString(),
      profile: {
        login: userJson.login,
        name: userJson.name,
        avatarUrl: userJson.avatar_url,
        bio: userJson.bio,
        followers: userJson.followers,
        following: userJson.following,
        publicRepos: userJson.public_repos,
        htmlUrl: userJson.html_url,
      },
      repos: allRepos.filter((r) => !r.fork),
      languages: computeLanguageBreakdown(allRepos),
      contributions,
    };

    if (!bypassCache) {
      cache.set(username, {
        snapshot,
        expiresAt: Date.now() + CACHE_TTL_MS,
      });
    }

    return snapshot;
  } catch {
    if (!bypassCache && cached) {
      return cached.snapshot;
    }
    return {
      status: "error",
      username,
      profileUrl,
      fetchedAt: new Date().toISOString(),
      profile: null,
      repos: [],
      languages: [],
      contributions: null,
      message: "Network error while fetching GitHub activity.",
    };
  }
}
