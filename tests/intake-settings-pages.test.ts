import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterAll, describe, expect, it, vi } from "vitest";
import IntakePage from "@/app/(staff)/intake/page";
import SettingsPage from "@/app/(staff)/settings/page";
import { ColorModeProvider } from "@/components/color-mode-provider";

// Components read configuration at import time, before test hooks run.
vi.hoisted(() => vi.stubEnv("NEXT_PUBLIC_CONVEX_URL", ""));
afterAll(() => vi.unstubAllEnvs());

describe("intake and settings pages", () => {
  it("renders labelled intake fallback content without Convex", () => {
    const html = renderToStaticMarkup(createElement(IntakePage));
    expect(html).toContain("<h1>Incoming forms</h1>");
    expect(html).toContain("Connect Convex to review incoming form rows.");
  });

  it("renders labelled settings fallback content without Convex", () => {
    const html = renderToStaticMarkup(
      createElement(ColorModeProvider, null, createElement(SettingsPage)),
    );
    expect(html).toContain("<h1>Operations settings</h1>");
    expect(html).toContain("Connect Convex to change the threshold");
    expect(html).toContain("Color mode");
    expect(html).toContain("System");
    expect(html).toContain("Dark");
    expect(html).toContain("Light");
    expect(html).toContain('value="system"');
    expect(html).toContain("checked");
  });
});
