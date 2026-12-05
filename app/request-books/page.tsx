import { ConvexHttpClient } from "convex/browser";
import { Suspense } from "react";
import { api } from "@/convex/_generated/api";
import { BrandLogo } from "@/components/brand-logo";
import { RequestableTitleList } from "@/components/requests/requestable-title-list";
import type { RequestableTitle } from "@/convex/titles";
import { publicRequestsHoldMessage } from "@/lib/domain/orgSettings";

export const dynamic = "force-dynamic";

async function RequestableBooks({ inviteToken }: { inviteToken?: string }) {
  const convexUrl = process.env.NEXT_PUBLIC_CONVEX_URL;
  let titles: RequestableTitle[] = [];
  let holdMessage: string | undefined;
  let schoolName: string | undefined;
  let schoolAddress: string | undefined;
  let invitationInvalid = !inviteToken;
  if (convexUrl) {
    try {
      const client = new ConvexHttpClient(convexUrl);
      const gate = await client.query(api.orgSettings.publicRequestGate, {});
      holdMessage = publicRequestsHoldMessage(gate.publicRequests);
      if (holdMessage === undefined) {
        const preview = inviteToken
          ? await client.query(api.schoolRequestInvites.publicPreview, {
              token: inviteToken,
            })
          : { kind: "invalid" as const };
        if (preview.kind !== "valid") {
          invitationInvalid = true;
        } else {
          schoolName = preview.schoolName;
          schoolAddress = preview.schoolAddress;
          titles = await client.query(api.titles.listRequestable, {
            inviteToken,
          });
        }
      }
    } catch {
      titles = [];
    }
  }

  return (
    <RequestableTitleList
      titles={titles}
      holdMessage={holdMessage}
      schoolName={schoolName}
      schoolAddress={schoolAddress}
      invitationInvalid={invitationInvalid}
      inviteToken={inviteToken}
      allowUnconfiguredEntry={
        !convexUrl && process.env.NEXT_PUBLIC_E2E_UNCONFIGURED_REQUESTS === "1"
      }
    />
  );
}

export default async function RequestBooksPage({
  searchParams,
}: {
  searchParams: Promise<{ invite?: string }>;
}) {
  const { invite } = await searchParams;
  const inviteToken = invite?.trim() || undefined;
  return (
    <main id="content" className="request-page stack">
      <nav className="public-nav" aria-label="Request page navigation">
        <span className="brand brand-dark">
          <BrandLogo />
          <small>School requests</small>
        </span>
      </nav>
      <div className="page-intro">
        <h1>Request books</h1>
        {inviteToken ? <p>Submitting reserves copies for your school.</p> : null}
      </div>
      <Suspense
        fallback={
          <p role="status" aria-live="polite">
            Loading titles…
          </p>
        }
      >
        <RequestableBooks inviteToken={inviteToken} />
      </Suspense>
    </main>
  );
}
