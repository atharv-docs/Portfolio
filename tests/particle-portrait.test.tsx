import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { GrainDissolve } from "@/components/ui/grain-dissolve";

describe("GrainDissolve portrait component", () => {
  it("renders accessible role, fallback image, and canvas and handles pointer interaction", () => {
    const { container } = render(
      <GrainDissolve src="/images/atharv-hero.webp" alt="Atharv Gupta" mode="photo" />
    );

    expect(screen.getByRole("img", { name: "Atharv Gupta" })).toBeInTheDocument();
    const canvas = container.querySelector("canvas");
    expect(canvas).toBeInTheDocument();

    fireEvent.pointerMove(window, { clientX: 120, clientY: 120 });
    fireEvent.pointerDown(window, { clientX: 120, clientY: 120 });
  });
});
