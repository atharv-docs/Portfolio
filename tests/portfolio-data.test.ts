import { describe, expect, it } from "vitest";
import { PROJECT_CATEGORIES, portfolio } from "@/data/portfolio";

describe("portfolio central data schema", () => {
  it("contains verified identity, contact, and asset configuration", () => {
    expect(portfolio.identity.name).toBe("Atharv Gupta");
    expect(portfolio.identity.email).toBe("atharv.1atharv.1@gmail.com");
    expect(portfolio.identity.githubUsername).toBe("atharv-docs");
    expect(portfolio.identity.githubUrl).toBe("https://github.com/atharv-docs");
    expect(portfolio.identity.linkedinUrl).toBe("https://www.linkedin.com/in/atharv-gupta2008/");
    expect(portfolio.identity.portraitPath).toBe("/images/atharv-hero.webp");
    expect(portfolio.identity.resumePath).toBe("/resume.pdf");
  });

  it("defines the 7 projects with exact predictable slugs and zero invented links", () => {
    expect(PROJECT_CATEGORIES).toEqual([
      "All",
      "AI/ML",
      "Hardware & Robotics",
      "Web Development",
      "IoT",
    ]);

    expect(portfolio.projects.map((p) => p.slug)).toEqual([
      "beatiq",
      "who-touched-my-tarball",
      "urvara",
      "valetos",
      "karigar",
      "festum-informaticae",
      "emotion-buddy",
      "medsimplify",
      "mindmantra",
    ]);

    const expectedGithubLinks: Record<string, string | null> = {
      medsimplify: "https://github.com/atharv-docs/Medical-Report-Summarizer",
      "who-touched-my-tarball":
        "https://github.com/atharv-docs/who-touched-my-tarball",
      urvara: "https://github.com/atharv-docs/laalkabutar-urvara-hackoween",
    };

    for (const project of portfolio.projects) {
      expect(project.title.length).toBeGreaterThan(0);
      expect(project.overview.length).toBeGreaterThan(0);
      expect(project.categories.length).toBeGreaterThan(0);
      expect(Array.isArray(project.techStack)).toBe(true);
      expect(Array.isArray(project.screenshots)).toBe(true);
      expect(project.links.github).toBe(
        expectedGithubLinks[project.slug] ?? null
      );
      expect(project.links.demo).toBeNull();
      expect(project.links.docs).toBeNull();
    }
  });

  it("defines the 5 skill categories without proficiency bars or ratings", () => {
    expect(portfolio.skills.map((s) => s.category)).toEqual([
      "Programming",
      "AI & Machine Learning",
      "Embedded Systems",
      "Web Development",
      "Development & Infrastructure",
    ]);

    for (const group of portfolio.skills) {
      for (const item of group.items) {
        expect(typeof item.name).toBe("string");
        expect("level" in item).toBe(false);
        expect("percentage" in item).toBe(false);
      }
    }
  });

  it("defines all 10 achievements with 5 featured Tier-1 items, 6 experience entries, and 6 lab topics", () => {
    expect(portfolio.achievements).toHaveLength(10);
    expect(portfolio.achievements.filter((a) => a.featured)).toHaveLength(5);
    expect(portfolio.experience).toHaveLength(6);
    expect(portfolio.lab).toHaveLength(6);
    expect(portfolio.education[0]?.institution).toBe(
      "Newton School of Technology, Rishihood University"
    );
  });
});
