"use client";

import { Button } from "@/components/graphical";

export default function StaffError() {
  return (
    <main id="content" className="stack">
      <section
        className="card stack"
        role="alert"
        aria-labelledby="staff-error-heading"
      >
        <h1 id="staff-error-heading">This view couldn’t load</h1>
        <p>Reload to try again, or choose another view from the navigation.</p>
        <div className="row">
          <Button onClick={() => window.location.reload()}>Reload page</Button>
        </div>
      </section>
    </main>
  );
}
