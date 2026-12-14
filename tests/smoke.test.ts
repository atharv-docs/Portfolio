import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

describe("project scaffold smoke check", () => {
  it("contains the transparent hero portrait cutout at public/images/atharv-hero.webp", () => {
    const portraitPath = path.join(process.cwd(), "public", "images", "atharv-hero.webp");
    expect(fs.existsSync(portraitPath)).toBe(true);
    const bytes = fs.readFileSync(portraitPath);
    expect(bytes.subarray(0, 4).toString("ascii")).toBe("RIFF");
    expect(bytes.subarray(8, 12).toString("ascii")).toBe("WEBP");
  });
});
