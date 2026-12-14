import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ArchiveSection } from "@/components/sections/ArchiveSection";

vi.mock("gsap", () => ({
  default: {
    registerPlugin: vi.fn(),
    matchMedia: () => ({ add: vi.fn(), revert: vi.fn() }),
    from: vi.fn(),
  },
}));

vi.mock("gsap/ScrollTrigger", () => ({
  ScrollTrigger: {},
}));

vi.mock("@gsap/react", () => ({
  useGSAP: vi.fn(),
}));

describe("redesigned portfolio sections", () => {
  it("renders brutalist ATHARV hero with tagline and system status", () => {
    render(<HeroSection />);
    expect(screen.getByRole("heading", { name: "ATHARV" })).toBeInTheDocument();
    expect(
      screen.getByText("Building at the intersection of AI, engineering and imagination.")
    ).toBeInTheDocument();
    expect(screen.getByText(/SYS \/\/ ONLINE/i)).toBeInTheDocument();
  });

  it("renders About section with exact editorial copy", () => {
    render(<AboutSection />);
    expect(
      screen.getByText(/connect software, intelligence and the physical world/i)
    ).toBeInTheDocument();
  });

  it("renders digital display panels for all featured projects", () => {
    render(<ProjectsSection />);
    expect(screen.getByText("BeatIQ / Heart Guard Glove")).toBeInTheDocument();
    expect(screen.getByText("MedSimplify")).toBeInTheDocument();
    expect(screen.getByText("Emotion Buddy")).toBeInTheDocument();
    expect(screen.getByText("Karigar")).toBeInTheDocument();
    expect(screen.getByText("ValetOS")).toBeInTheDocument();
  });

  it("renders retro digital archive with experience and achievements", () => {
    render(<ArchiveSection />);
    expect(screen.getByText("Arogyam Foundation")).toBeInTheDocument();
    expect(screen.getByText(/IEEE YESIST12 2024/i)).toBeInTheDocument();
  });
});
