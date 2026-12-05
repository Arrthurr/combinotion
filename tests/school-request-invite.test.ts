import { describe, expect, it } from "vitest";
import {
  hashSchoolRequestInviteToken,
  schoolRequestInvitePath,
  schoolRequestInviteState,
} from "@/lib/schoolRequestInvite";

describe("school request invitations", () => {
  it("treats a future unused invite as valid", () => {
    expect(
      schoolRequestInviteState({ expiresAt: 2_000 }, 1_000),
    ).toBe("valid");
  });

  it("expires at the deadline, not after it", () => {
    expect(
      schoolRequestInviteState({ expiresAt: 1_000 }, 1_000),
    ).toBe("expired");
  });

  it("prefers used and revoked over expiry", () => {
    expect(
      schoolRequestInviteState(
        { expiresAt: 2_000, usedAt: 1_500 },
        1_000,
      ),
    ).toBe("used");
    expect(
      schoolRequestInviteState(
        { expiresAt: 2_000, revokedAt: 1_200, usedAt: 1_500 },
        1_000,
      ),
    ).toBe("revoked");
  });

  it("hashes tokens case-insensitively", async () => {
    expect(await hashSchoolRequestInviteToken("AbC")).toBe(
      await hashSchoolRequestInviteToken(" abc "),
    );
  });

  it("builds the public invitation path", () => {
    expect(schoolRequestInvitePath("deadbeef")).toBe(
      "/request-books?invite=deadbeef",
    );
  });
});
