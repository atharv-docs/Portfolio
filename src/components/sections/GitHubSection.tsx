"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowUpRight, GitFork, RefreshCw, Star } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import type { ContributionDay, GitHubSnapshot } from "@/lib/github";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { cn } from "@/lib/utils";

interface GitHubSectionProps {
  initialSnapshot?: GitHubSnapshot;
}

const HEATMAP_LEVELS: Record<ContributionDay["level"], string> = {
  0: "bg-[#161821]",
  1: "bg-[#1E3A5F]",
  2: "bg-[#2563EB]/70",
  3: "bg-[#3B82F6]",
  4: "bg-[#60A5FA]",
};

function makeErrorSnapshot(message: string): GitHubSnapshot {
  return {
    status: "error",
    username: portfolio.identity.githubUsername,
    profileUrl: portfolio.identity.githubUrl,
    fetchedAt: new Date().toISOString(),
    profile: null,
    repos: [],
    languages: [],
    contributions: null,
    message,
  };
}

export function GitHubSection({ initialSnapshot }: GitHubSectionProps) {
  const [snapshot, setSnapshot] = useState<GitHubSnapshot | null>(
    initialSnapshot ?? null
  );
  const [loading, setLoading] = useState(!initialSnapshot);

  const loadSnapshot = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/github");
      if (res.ok) {
        setSnapshot((await res.json()) as GitHubSnapshot);
      } else {
        setSnapshot((prev) =>
          prev ?? makeErrorSnapshot("Unable to load GitHub telemetry right now.")
        );
      }
    } catch {
      setSnapshot((prev) =>
        prev ?? makeErrorSnapshot("Network error while loading GitHub activity.")
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialSnapshot) return;
    let cancelled = false;
    fetch("/api/github")
      .then((res) => (res.ok ? (res.json() as Promise<GitHubSnapshot>) : null))
      .then((data) => {
        if (!cancelled) {
          setSnapshot(
            data ?? makeErrorSnapshot("Unable to load GitHub telemetry right now.")
          );
        }
      })
      .catch(() => {
        if (!cancelled) {
          setSnapshot(
            makeErrorSnapshot("Network error while loading GitHub activity.")
          );
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [initialSnapshot]);

  return (
    <section
      id="github"
      aria-labelledby="github-heading"
      className="border-b border-[#1E2028] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeader
            index="08"
            headingId="github-heading"
            title="GitHub & Open Source"
            description={`Live repositories, language distribution, and activity from @${portfolio.identity.githubUsername}.`}
            className="mb-0"
          />

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => void loadSnapshot()}
              disabled={loading}
              className="pressable inline-flex items-center gap-1.5 rounded-lg border border-[#1E2028] bg-[#141417] px-3 py-1.5 font-mono text-xs text-[#9CA3AF] hover:border-[#2F3342] hover:text-[#ECECEF] disabled:opacity-50"
            >
              <RefreshCw
                className={cn("h-3.5 w-3.5", loading && "animate-spin")}
                strokeWidth={1.5}
              />
              <span>Refresh</span>
            </button>
            <a
              href={portfolio.identity.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pressable inline-flex items-center gap-1.5 rounded-lg border border-[#1E2028] bg-[#141417] px-3 py-1.5 font-mono text-xs text-[#ECECEF] hover:border-[#3B82F6]/60"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              <span>@{portfolio.identity.githubUsername}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#6B7280]" strokeWidth={1.5} />
            </a>
          </div>
        </div>

        <div className="mt-10">
          {loading && !snapshot && (
            <div className="grid gap-4 lg:grid-cols-3" aria-busy="true">
              <div className="h-44 animate-pulse rounded-xl border border-[#1E2028] bg-[#141417]" />
              <div className="h-44 animate-pulse rounded-xl border border-[#1E2028] bg-[#141417] lg:col-span-2" />
            </div>
          )}

          {snapshot && snapshot.status !== "ok" && (
            <div className="flex flex-col gap-4 rounded-xl border border-[#1E2028] bg-[#141417] p-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1">
                <p className="font-mono text-xs text-[#3B82F6]">
                  {snapshot.status === "rate-limited"
                    ? "GITHUB_RATE_LIMIT"
                    : "GITHUB_UNAVAILABLE"}
                </p>
                <p className="text-sm text-[#9CA3AF]">
                  {snapshot.message ??
                    "Live GitHub telemetry is temporarily unavailable."}
                </p>
              </div>
              <a
                href={snapshot.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pressable inline-flex w-fit items-center gap-2 rounded-lg bg-[#ECECEF] px-4 py-2 text-xs font-medium text-[#0F0F11] hover:bg-white"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>View @{snapshot.username} on GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </a>
            </div>
          )}

          {snapshot && snapshot.status === "ok" && snapshot.profile && (
            <div className="space-y-6">
              <div className="grid gap-4 lg:grid-cols-12">
                <div className="flex flex-col justify-between rounded-xl border border-[#1E2028] bg-[#141417] p-6 lg:col-span-5">
                  <div className="flex items-start gap-4">
                    <Image
                      src={snapshot.profile.avatarUrl}
                      alt={snapshot.profile.login}
                      width={52}
                      height={52}
                      unoptimized
                      className="h-13 w-13 rounded-full border border-[#1E2028] object-cover"
                    />
                    <div className="min-w-0">
                      <h3 className="truncate font-display text-lg font-bold text-[#ECECEF]">
                        {snapshot.profile.name ?? snapshot.profile.login}
                      </h3>
                      <p className="font-mono text-xs text-[#3B82F6]">
                        @{snapshot.profile.login}
                      </p>
                      {snapshot.profile.bio && (
                        <p className="mt-2 text-xs leading-relaxed text-[#9CA3AF]">
                          {snapshot.profile.bio}
                        </p>
                      )}
                    </div>
                  </div>

                  <dl className="mt-6 grid grid-cols-3 gap-3 border-t border-[#1E2028] pt-4 font-mono tabular-nums">
                    <div>
                      <dt className="text-[11px] text-[#6B7280]">Repos</dt>
                      <dd className="mt-1 text-base font-medium text-[#ECECEF]">
                        {snapshot.profile.publicRepos}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] text-[#6B7280]">Followers</dt>
                      <dd className="mt-1 text-base font-medium text-[#ECECEF]">
                        {snapshot.profile.followers}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] text-[#6B7280]">Following</dt>
                      <dd className="mt-1 text-base font-medium text-[#ECECEF]">
                        {snapshot.profile.following}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="flex flex-col justify-between rounded-xl border border-[#1E2028] bg-[#141417] p-6 lg:col-span-7">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs text-[#ECECEF]">
                      Contribution Activity
                    </span>
                    {snapshot.contributions && (
                      <span className="font-mono text-xs tabular-nums text-[#9CA3AF]">
                        {snapshot.contributions.totalLastYear} contributions (last year)
                      </span>
                    )}
                  </div>

                  {snapshot.contributions && snapshot.contributions.days.length > 0 ? (
                    <div className="mt-4 overflow-x-auto pb-1">
                      <div
                        aria-label="GitHub contribution heatmap"
                        className="inline-grid grid-flow-col grid-rows-7 gap-1"
                      >
                        {snapshot.contributions.days.slice(-364).map((day) => (
                          <span
                            key={day.date}
                            title={`${day.date}: ${day.count} contributions`}
                            className={cn(
                              "h-2.5 w-2.5 rounded-[2px]",
                              HEATMAP_LEVELS[day.level]
                            )}
                          />
                        ))}
                      </div>
                    </div>
                  ) : (
                    <p className="mt-4 text-xs text-[#6B7280]">
                      Contribution calendar unavailable right now—repository metrics remain live below.
                    </p>
                  )}

                  {snapshot.languages.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-2.5 border-t border-[#1E2028] pt-4">
                      {snapshot.languages.map((lang) => (
                        <span
                          key={lang.language}
                          className="inline-flex items-center gap-2 rounded-md border border-[#1E2028] bg-[#0F0F11] px-2.5 py-1 font-mono text-xs tabular-nums"
                        >
                          <span className="text-[#ECECEF]">{lang.language}</span>
                          <span className="text-[#6B7280]">{lang.percentage}%</span>
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {snapshot.repos.length > 0 && (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {snapshot.repos.slice(0, 6).map((repo) => (
                    <a
                      key={repo.name}
                      href={repo.htmlUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover-lift group flex flex-col justify-between rounded-xl border border-[#1E2028] bg-[#141417] p-5"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <h4 className="truncate font-mono text-sm font-medium text-[#ECECEF] group-hover:text-[#3B82F6]">
                            {repo.name}
                          </h4>
                          <ArrowUpRight
                            className="h-4 w-4 shrink-0 text-[#6B7280] group-hover:text-[#ECECEF]"
                            strokeWidth={1.5}
                          />
                        </div>
                        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#9CA3AF]">
                          {repo.description ?? "No repository description provided."}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t border-[#1E2028] pt-3 font-mono text-[11px] tabular-nums text-[#6B7280]">
                        <span>{repo.language ?? "Mixed"}</span>
                        <span className="inline-flex items-center gap-3">
                          <span className="inline-flex items-center gap-1">
                            <Star className="h-3.5 w-3.5" strokeWidth={1.5} />
                            {repo.stargazersCount}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <GitFork className="h-3.5 w-3.5" strokeWidth={1.5} />
                            {repo.forksCount}
                          </span>
                        </span>
                      </div>
                    </a>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}