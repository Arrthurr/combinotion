import { renderToStaticMarkup } from "react-dom/server";
import { afterAll, describe, expect, it, vi } from "vitest";
import { BooksCatalog } from "@/components/books/books-catalog";
import { GraphicalProvider, theme } from "@/components/graphical";

const { query } = vi.hoisted(() => {
  vi.stubEnv("NEXT_PUBLIC_CONVEX_URL", "https://catalog-test.convex.cloud");
  return { query: vi.fn() };
});
vi.mock("convex/react", () => ({ useQuery: query }));
afterAll(() => vi.unstubAllEnvs());

function renderCatalog() {
  return renderToStaticMarkup(
    <GraphicalProvider document={theme}>
      <BooksCatalog />
    </GraphicalProvider>,
  );
}

describe("book catalog overview", () => {
  it("shows independent inventory totals, stock warnings, and title workspace links", () => {
    query.mockReturnValue([
      {
        _id: "healthy",
        title: "Zebra",
        author: "Writer A",
        isbn: "123",
        quantityOnHand: 20,
        activeReservedQuantity: 3,
        availableQuantity: 17,
        lowStock: false,
        shortage: false,
        reorderNeeded: false,
      },
      {
        _id: "short",
        title: "Apple",
        author: "Writer B",
        isbn: "456",
        quantityOnHand: 2,
        activeReservedQuantity: 5,
        availableQuantity: 0,
        lowStock: true,
        shortage: true,
        reorderNeeded: true,
      },
      {
        _id: "reorder",
        title: "Moon",
        author: "Writer C",
        isbn: "789",
        quantityOnHand: 18,
        activeReservedQuantity: 4,
        availableQuantity: 14,
        lowStock: false,
        shortage: false,
        reorderNeeded: true,
      },
    ]);
    const html = renderCatalog();
    const metrics = [...html.matchAll(/class="metric-value">([^<]+)</g)].map(
      (match) => match[1],
    );
    expect(metrics).toEqual(["3", "31", "12", "2"]);
    expect(html).toContain('href="/books/short"');
    expect(html).toContain("Shortage");
    expect(html).toContain("Reorder needed");
    expect(html).toContain("In stock");
    expect(html.indexOf('href="/books/short"')).toBeLessThan(
      html.indexOf('href="/books/healthy"'),
    );
    expect(html).toContain("Showing 3 of 3 titles");
  });

  it("distinguishes loading inventory from an empty catalog", () => {
    query.mockReturnValue(undefined);
    const loading = renderCatalog();
    expect(loading).toContain("Loading titles…");
    expect(loading).not.toContain("Your catalog starts here");
    query.mockReturnValue([]);
    const empty = renderCatalog();
    expect(empty).toContain("Your catalog starts here");
    expect(empty).toContain("Showing 0 of 0 titles");
    expect(empty).not.toContain("Loading titles…");
  });
});
