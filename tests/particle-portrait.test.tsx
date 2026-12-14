import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ParticlePortrait } from "@/components/ui/ParticlePortrait";

describe("ParticlePortrait interactive canvas", () => {
  it("renders canvas and handles pointer move/leave without errors", () => {
    const { container } = render(
      <ParticlePortrait src="/images/atharv-hero.webp" alt="Atharv Gupta" />
    );

    const canvas = container.querySelector("canvas");
    expect(canvas).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Atharv Gupta" })).toBeInTheDocument();

    fireEvent.pointerMove(canvas!, { clientX: 120, clientY: 120 });
    fireEvent.pointerLeave(canvas!);
  });
});
