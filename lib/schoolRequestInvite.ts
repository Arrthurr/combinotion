export const SCHOOL_REQUEST_INVITE_TTL_MS = 30 * 24 * 60 * 60 * 1000;
export const SCHOOL_REQUEST_INVITE_INVALID_MESSAGE =
  "This invitation is missing or no longer valid.";

export type SchoolRequestInviteRecord = {
  expiresAt: number;
  usedAt?: number;
  revokedAt?: number;
};

export function schoolRequestInviteState(
  invite: SchoolRequestInviteRecord,
  now: number,
) {
  if (invite.revokedAt !== undefined) return "revoked" as const;
  if (invite.usedAt !== undefined) return "used" as const;
  if (invite.expiresAt <= now) return "expired" as const;
  return "valid" as const;
}

export async function hashSchoolRequestInviteToken(token: string) {
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(token.trim().toLowerCase()),
  );
  return Array.from(new Uint8Array(digest), (byte) =>
    byte.toString(16).padStart(2, "0"),
  ).join("");
}

export function createSchoolRequestInviteToken() {
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join(
    "",
  );
}

export function schoolRequestInvitePath(token: string) {
  return `/request-books?invite=${token}`;
}
