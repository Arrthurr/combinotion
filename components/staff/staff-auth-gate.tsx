"use client";

import { useConvexAuth } from "convex/react";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { Button } from "@/components/graphical";

export function StaffAuthGate({ children }: { children: ReactNode }) {
  const { isLoading, isAuthenticated } = useConvexAuth();
  const pathname = usePathname();

  if (isLoading) {
    return (
      <main id="content" className="stack" aria-busy="true">
        <section className="card" role="status">
          <p>Connecting to your staff workspace…</p>
        </section>
      </main>
    );
  }

  if (!isAuthenticated) {
    return (
      <main id="content" className="stack">
        <section className="card stack" aria-labelledby="staff-auth-heading">
          <h1 id="staff-auth-heading">Your session could not be verified</h1>
          <p>Reload to reconnect, or sign in again.</p>
          <div className="row">
            <Button onClick={() => window.location.reload()}>Reload page</Button>
            <a
              className="text-link"
              href={`/sign-in?redirect_url=${encodeURIComponent(pathname)}`}
            >
              Sign in
            </a>
          </div>
        </section>
      </main>
    );
  }

  return children;
}
