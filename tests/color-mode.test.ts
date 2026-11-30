import { describe, expect, it } from "vitest";
import {
  DEFAULT_COLOR_MODE_PREFERENCE,
  parseColorModePreference,
  resolveColorMode,
} from "@/lib/colorMode";

describe("color mode preference", () => {
  it("defaults to system, including invalid stored values", () => {
    expect(DEFAULT_COLOR_MODE_PREFERENCE).toBe("system");
    expect(parseColorModePreference(undefined)).toBe("system");
    expect(parseColorModePreference(null)).toBe("system");
    expect(parseColorModePreference("")).toBe("system");
    expect(parseColorModePreference("auto")).toBe("system");
    expect(parseColorModePreference("night")).toBe("system");
  });

  it("keeps an explicit system, dark, or light choice", () => {
    expect(parseColorModePreference("system")).toBe("system");
    expect(parseColorModePreference("dark")).toBe("dark");
    expect(parseColorModePreference("light")).toBe("light");
  });

  it("follows the operating system only when the choice is system", () => {
    expect(resolveColorMode("system", true)).toBe("dark");
    expect(resolveColorMode("system", false)).toBe("light");
    expect(resolveColorMode("dark", false)).toBe("dark");
    expect(resolveColorMode("light", true)).toBe("light");
  });
});
