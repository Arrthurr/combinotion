import type { RequestableTitle } from "@/convex/titles";
import { CirclePause } from "lucide-react";
import { RequestForm } from "./request-form";
import { SCHOOL_REQUEST_INVITE_INVALID_MESSAGE } from "@/lib/schoolRequestInvite";

export function RequestableTitleList({
  titles,
  allowUnconfiguredEntry = false,
  holdMessage,
  schoolName,
  schoolAddress,
  invitationInvalid = false,
  inviteToken,
}: {
  titles: RequestableTitle[];
  allowUnconfiguredEntry?: boolean;
  holdMessage?: string;
  schoolName?: string;
  schoolAddress?: string;
  invitationInvalid?: boolean;
  inviteToken?: string;
}) {
  const showForm =
    !holdMessage &&
    (!invitationInvalid || (allowUnconfiguredEntry && Boolean(inviteToken)));
  if (!holdMessage && !showForm) {
    return <p role="status">{SCHOOL_REQUEST_INVITE_INVALID_MESSAGE}</p>;
  }
  return (
    <section className="stack" aria-labelledby="requestable-titles">
      <h2 id="requestable-titles">Available titles</h2>
      {holdMessage ? (
        <div className="empty-state" role="status">
          <span aria-hidden="true"><CirclePause size={23} /></span>
          <div>
            <strong>Requests are taking a short pause</strong>
            <p>{holdMessage}</p>
          </div>
        </div>
      ) : (
        <RequestForm
          titles={titles}
          allowUnconfiguredEntry={allowUnconfiguredEntry}
          schoolName={schoolName}
          schoolAddress={schoolAddress}
          inviteToken={inviteToken}
        />
      )}
    </section>
  );
}
