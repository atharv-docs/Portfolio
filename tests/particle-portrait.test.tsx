import { fireEvent, render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AsciiInk } from "@/components/ui/ascii-ink";

describe("AsciiInk fluid portrait component", () => {
  it("renders canvas inside host container and handles pointer strokes cleanly", () => {
    const { container } = render(
      <div className="relative h-64 w-64">
        <AsciiInk image="/images/atharv-hero.webp" />
      </div>
    );

    const host = container.firstElementChild!;
    const canvas = container.querySelector("canvas");
    expect(canvas).toBeInTheDocument();

    fireEvent.pointerMove(host, { clientX: 80, clientY: 80, pointerType: "mouse" });
    fireEvent.pointerLeave(host);
  });
});
