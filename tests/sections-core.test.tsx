import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { AchievementsSection } from "@/components/sections/AchievementsSection";

vi.mock("gsap", () => ({
  default: {
    registerPlugin: vi.fn(),
    matchMedia: () => ({ add: vi.fn(), revert: vi.fn() }),
    from: vi.fn(),
  },
}));

vi.mock("@gsap/react", () => ({
  useGSAP: vi.fn(),
}));

describe("core portfolio sections 01-05", () => {
  it("renders Hero portrait when present, falls back cleanly on missing/error, and guards resume CTA", () => {
    const { rerender } = render(
      <HeroSection hasPortraitFile={true} hasResumeFile={true} />
    );

    const img = screen.getByRole("img", { name: /atharv gupta/i });
    expect(img.getAttribute("src")).toMatch(/\/images\/atharv-hero\.webp$/);
    expect(screen.getByRole("link", { name: /download resume/i })).toHaveAttribute(
      "href",
      "/resume.pdf"
    );

    fireEvent.error(img);
    expect(screen.getByTestId("hero-portrait-fallback")).toBeInTheDocument();

    rerender(<HeroSection hasPortraitFile={false} hasResumeFile={false} />);
    expect(screen.getByTestId("hero-portrait-fallback")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /resume \(coming soon\)/i })).toBeDisabled();
  });

  it("filters projects across categories cleanly", () => {
    render(<ProjectsSection />);

    expect(screen.getByText("BeatIQ / Heart Guard Glove")).toBeInTheDocument();
    expect(screen.getByText("ValetOS")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: "IoT" }));
    expect(screen.getByText("BeatIQ / Heart Guard Glove")).toBeInTheDocument();
    expect(screen.getByText("Emotion Buddy")).toBeInTheDocument();
    expect(screen.queryByText("ValetOS")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: "All" }));
    expect(screen.getByText("MindMantra")).toBeInTheDocument();
  });

  it("renders all 5 skill categories without proficiency bars or ratings", () => {
    const { container } = render(<SkillsSection />);
    expect(screen.getByText("Programming")).toBeInTheDocument();
    expect(screen.getByText("Ollama")).toBeInTheDocument();
    expect(screen.getByText("ESP32")).toBeInTheDocument();
    expect(screen.getByText("Cloudflare")).toBeInTheDocument();
    expect(container.querySelectorAll('[role="progressbar"]')).toHaveLength(0);
    expect(screen.queryByText(/%/)).not.toBeInTheDocument();
  });

  it("renders Tier-1 featured achievements separately from standard cards", () => {
    render(<AchievementsSection />);
    expect(screen.getByText("IEEE YESIST12 2024")).toBeInTheDocument();
    expect(screen.getByText("UDAY Startup Investment & Ideation Program")).toBeInTheDocument();
    expect(screen.getByText("District-Level Fencing")).toBeInTheDocument();
  });
});
