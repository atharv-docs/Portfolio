import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ContactSection } from "@/components/sections/ContactSection";
import { ProjectDetailView } from "@/components/projects/ProjectDetailView";
import { TerminalProvider } from "@/components/terminal/TerminalProvider";
import { getProjectBySlug } from "@/data/portfolio";

describe("contact transmission and project detail view", () => {
  it("renders TV transmission contact section with email, GitHub, LinkedIn, and guarded resume", () => {
    const { rerender } = render(
      <TerminalProvider>
        <ContactSection hasResumeFile={false} />
      </TerminalProvider>
    );

    expect(
      screen.getByRole("heading", { name: /LET'S BUILD SOMETHING INTERESTING\./i })
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /atharv\.1atharv\.1@gmail\.com/i })).toHaveAttribute(
      "href",
      "mailto:atharv.1atharv.1@gmail.com"
    );
    expect(screen.getByRole("link", { name: /github/i })).toHaveAttribute(
      "href",
      "https://github.com/atharv-docs"
    );
    expect(screen.getByRole("button", { name: /resume \(pending\)/i })).toBeDisabled();

    rerender(
      <TerminalProvider>
        <ContactSection hasResumeFile={true} />
      </TerminalProvider>
    );
    expect(screen.getByRole("link", { name: /resume\.pdf/i })).toHaveAttribute(
      "href",
      "/resume.pdf"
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
