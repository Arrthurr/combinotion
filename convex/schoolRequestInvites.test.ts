/// <reference types="vite/client" />
import { convexTest } from "convex-test";
import { describe, expect, it } from "vitest";
import { api, internal } from "./_generated/api";
import schema from "./schema";

const modules = import.meta.glob("./**/!(*.*.*)*.*s");

async function createStaffTest() {
  const t = convexTest(schema, modules);
  await t.mutation(internal.staff.seedStaff, {
    clerkId: "staff_1",
    email: "coo@example.com",
  });
  const asStaff = t.withIdentity({ subject: "staff_1" });
  const schoolId = await asStaff.mutation(api.schools.createSchool, {
    name: "Joy School",
    address: "1 Main Street",
  });
  return { t, asStaff, schoolId };
}

describe("school request invitations", () => {
  it("lets staff mint a token that public preview accepts", async () => {
    const { asStaff, schoolId } = await createStaffTest();
    const created = await asStaff.mutation(api.schoolRequestInvites.create, {
      schoolId,
    });
    expect(created.path).toBe(`/request-books?invite=${created.token}`);
    expect(created.token).toMatch(/^[0-9a-f]{64}$/);
    expect(
      await asStaff.query(api.schoolRequestInvites.listForSchool, { schoolId }),
    ).toEqual([
      expect.objectContaining({
        inviteId: created.inviteId,
        state: "valid",
      }),
    ]);
    expect(
      await asStaff.query(api.schoolRequestInvites.publicPreview, {
        token: created.token,
      }),
    ).toEqual({
      kind: "valid",
      schoolName: "Joy School",
      schoolAddress: "1 Main Street",
    });
  });

  it("hides a revoked invitation from public preview", async () => {
    const { t, asStaff, schoolId } = await createStaffTest();
    const created = await asStaff.mutation(api.schoolRequestInvites.create, {
      schoolId,
    });
    await asStaff.mutation(api.schoolRequestInvites.revoke, {
      inviteId: created.inviteId,
    });
    expect(
      await t.query(api.schoolRequestInvites.publicPreview, {
        token: created.token,
      }),
    ).toEqual({ kind: "invalid" });
    expect(
      await asStaff.query(api.schoolRequestInvites.listForSchool, { schoolId }),
    ).toEqual([expect.objectContaining({ state: "revoked" })]);
  });

  it("rejects anonymous minting and listing", async () => {
    const { t, schoolId } = await createStaffTest();
    await expect(
      t.mutation(api.schoolRequestInvites.create, { schoolId }),
    ).rejects.toThrow("Authentication required");
    await expect(
      t.query(api.schoolRequestInvites.listForSchool, { schoolId }),
    ).rejects.toThrow("Authentication required");
  });
});
