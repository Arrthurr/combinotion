import { v } from "convex/values";
import type { MutationCtx, QueryCtx } from "./_generated/server";
import { query } from "./_generated/server";
import { staffMutation, staffQuery } from "./lib/auth";
import {
  createSchoolRequestInviteToken,
  hashSchoolRequestInviteToken,
  SCHOOL_REQUEST_INVITE_TTL_MS,
  schoolRequestInvitePath,
  schoolRequestInviteState,
} from "../lib/schoolRequestInvite";

async function inviteByToken(ctx: QueryCtx | MutationCtx, token: string) {
  const tokenHash = await hashSchoolRequestInviteToken(token);
  return await ctx.db
    .query("schoolRequestInvites")
    .withIndex("by_tokenHash", (q) => q.eq("tokenHash", tokenHash))
    .unique();
}

export async function findValidSchoolRequestInvite(
  ctx: QueryCtx | MutationCtx,
  token: string | undefined,
  now: number,
) {
  if (token === undefined || token.trim() === "") return null;
  const invite = await inviteByToken(ctx, token);
  if (!invite) return null;
  if (schoolRequestInviteState(invite, now) !== "valid") return null;
  const school = await ctx.db.get(invite.schoolId);
  if (!school) return null;
  return { invite, school };
}

export const create = staffMutation({
  args: { schoolId: v.id("schools") },
  handler: async (ctx, { schoolId }) => {
    const school = await ctx.db.get(schoolId);
    if (!school) {
      throw new Error("School not found");
    }
    const token = createSchoolRequestInviteToken();
    const now = Date.now();
    const expiresAt = now + SCHOOL_REQUEST_INVITE_TTL_MS;
    const inviteId = await ctx.db.insert("schoolRequestInvites", {
      schoolId,
      tokenHash: await hashSchoolRequestInviteToken(token),
      createdAt: now,
      expiresAt,
      createdByClerkId: ctx.identity.subject,
    });
    return {
      inviteId,
      token,
      expiresAt,
      path: schoolRequestInvitePath(token),
    };
  },
});

export const listForSchool = staffQuery({
  args: { schoolId: v.id("schools") },
  handler: async (ctx, { schoolId }) => {
    const school = await ctx.db.get(schoolId);
    if (!school) {
      throw new Error("School not found");
    }
    const now = Date.now();
    const invites = await ctx.db
      .query("schoolRequestInvites")
      .withIndex("by_school_created", (q) => q.eq("schoolId", schoolId))
      .collect();
    return invites
      .sort((left, right) => right.createdAt - left.createdAt)
      .map((invite) => ({
        inviteId: invite._id,
        createdAt: invite.createdAt,
        expiresAt: invite.expiresAt,
        state: schoolRequestInviteState(invite, now),
      }));
  },
});

export const revoke = staffMutation({
  args: { inviteId: v.id("schoolRequestInvites") },
  handler: async (ctx, { inviteId }) => {
    const invite = await ctx.db.get(inviteId);
    if (!invite) {
      throw new Error("Invitation not found");
    }
    const state = schoolRequestInviteState(invite, Date.now());
    if (state !== "valid") {
      return inviteId;
    }
    await ctx.db.patch(inviteId, { revokedAt: Date.now() });
    return inviteId;
  },
});

export const publicPreview = query({
  args: { token: v.string() },
  handler: async (ctx, { token }) => {
    const found = await findValidSchoolRequestInvite(ctx, token, Date.now());
    if (!found) return { kind: "invalid" as const };
    return {
      kind: "valid" as const,
      schoolName: found.school.name,
      schoolAddress: found.school.address,
    };
  },
});
