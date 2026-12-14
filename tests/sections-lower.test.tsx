import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { GitHubSection } from "@/components/sections/GitHubSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { ProjectDetailView } from "@/components/projects/ProjectDetailView";
import { getProjectBySlug } from "@/data/portfolio";
import type { GitHubSnapshot } from "@/lib/github";

describe("portfolio lower sections 08-11 and project detail", () => {
  it("renders GitHub profile, heatmap, repos, and languages on ok snapshot", () => {
    const okSnapshot: GitHubSnapshot = {
      status: "ok",
      username: "atharv-docs",
      profileUrl: "https://github.com/atharv-docs",
      fetchedAt: "2026-12-14T18:00:00Z",
      profile: {
        login: "atharv-docs",
        name: "Atharv Gupta",
        avatarUrl: "https://avatars.githubusercontent.com/u/1?v=4",
        bio: "Builder",
        followers: 15,
        following: 10,
        publicRepos: 8,
        htmlUrl: "https://github.com/atharv-docs",
      },
      repos: [
        {
          name: "emotion-buddy",
          description: "Pi companion",
          htmlUrl: "https://github.com/atharv-docs/emotion-buddy",
          language: "Python",
          stargazersCount: 4,
          forksCount: 1,
          updatedAt: "2026-12-01T00:00:00Z",
          fork: false,
        },
      ],
      languages: [{ language: "Python", count: 1, percentage: 100 }],
      contributions: {
        totalLastYear: 120,
        days: [
          { date: "2026-12-01", count: 2, level: 2 },
          { date: "2026-12-02", count: 0, level: 0 },
        ],
      },
    };

    render(<GitHubSection initialSnapshot={okSnapshot} />);
    expect(screen.getByText("emotion-buddy")).toBeInTheDocument();
    expect(screen.getByText(/120 contributions/i)).toBeInTheDocument();
    expect(screen.getAllByText("Python").length).toBeGreaterThanOrEqual(2);
    expect(screen.getByText("100%")).toBeInTheDocument();
  });

  it("renders honest non-fabricated fallback UI when GitHub is rate-limited", () => {
    const limitedSnapshot: GitHubSnapshot = {
      status: "rate-limited",
      username: "atharv-docs",
      profileUrl: "https://github.com/atharv-docs",
      fetchedAt: "2026-12-14T18:00:00Z",
      profile: null,
      repos: [],
      languages: [],
      contributions: null,
      message: "GitHub API rate limit reached.",
    };

    render(<GitHubSection initialSnapshot={limitedSnapshot} />);
    expect(screen.getByText(/rate limit/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /view @atharv-docs on github/i })).toHaveAttribute(
      "href",
      "https://github.com/atharv-docs"
    );
  });

  it("renders direct contact links without any contact form", () => {
    const { container } = render(<ContactSection />);
    expect(container.querySelector("form")).toBeNull();
    expect(screen.getByRole("link", { name: /send email/i })).toHaveAttribute(
      "href",
      "mailto:atharv.1atharv.1@gmail.com"
    );
    expect(screen.getByRole("link", { name: /github/i })).toHaveAttribute(
      "href",
      "https://github.com/atharv-docs"
    );
  });

  it("renders all required project detail sections and Coming Soon slots when links are null", () => {
    const project = getProjectBySlug("beatiq")!;
    render(<ProjectDetailView project={project} />);

    expect(screen.getByText("Overview")).toBeInTheDocument();
    expect(screen.getByText("Problem Statement")).toBeInTheDocument();
    expect(screen.getByText("Solution")).toBeInTheDocument();
    expect(screen.getByText("Architecture")).toBeInTheDocument();
    expect(screen.getByText("Technology Stack")).toBeInTheDocument();
    expect(screen.getByText("Development Process")).toBeInTheDocument();
    expect(screen.getByText("Screenshots Gallery")).toBeInTheDocument();
    expect(screen.getAllByText(/coming soon/i).length).toBeGreaterThanOrEqual(1);
  });
});
