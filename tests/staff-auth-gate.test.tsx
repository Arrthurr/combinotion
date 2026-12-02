import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { StaffAuthGate } from "@/components/staff/staff-auth-gate";
import { GraphicalProvider, theme } from "@/components/graphical";

const { auth } = vi.hoisted(() => ({ auth: vi.fn() }));
vi.mock("convex/react", () => ({ useConvexAuth: auth }));
vi.mock("next/navigation", () => ({ usePathname: () => "/inventory" }));

function ProtectedView() {
  const { isLoading, isAuthenticated } = auth();
  if (isLoading || !isAuthenticated) throw new Error("Authentication required");
  return <h1>Inventory</h1>;
}

function renderGate() {
  return renderToStaticMarkup(
    <GraphicalProvider document={theme}>
      <StaffAuthGate>
        <ProtectedView />
      </StaffAuthGate>
    </GraphicalProvider>,
  );
}

describe("staff authentication gate", () => {
  it("does not render protected views while authentication is unresolved", () => {
    auth.mockReturnValue({ isLoading: true, isAuthenticated: false });
    const html = renderGate();
    expect(html).toContain('role="status"');
    expect(html).toContain('aria-busy="true"');
    expect(html).not.toContain("<h1>Inventory</h1>");
  });

  it("renders protected views only after authentication is confirmed", () => {
    auth.mockReturnValue({ isLoading: false, isAuthenticated: true });
    expect(renderGate()).toContain("<h1>Inventory</h1>");
  });

  it("replaces protected views with recovery actions when authentication is lost", () => {
    auth.mockReturnValue({ isLoading: false, isAuthenticated: true });
    expect(renderGate()).toContain("<h1>Inventory</h1>");
    auth.mockReturnValue({ isLoading: false, isAuthenticated: false });
    const html = renderGate();
    expect(html).toContain("Your session could not be verified");
    expect(html).toContain("Reload page");
    expect(html).toContain('/sign-in?redirect_url=%2Finventory');
    expect(html).not.toContain("<h1>Inventory</h1>");
  });
});
