/// <reference types="vite/client" />
import { convexTest } from "convex-test";
import { afterEach, describe, expect, it, vi } from "vitest";
import { api, internal } from "./_generated/api";
import schema from "./schema";

const modules = import.meta.glob("./**/!(*.*.*)*.*s");

async function createStaffTest() {
  const t = convexTest(schema, modules);
  await t.mutation(internal.staff.seedStaff, {
    clerkId: "staff_1",
    email: "coo@example.com",
  });
  await t.run(async (ctx) => {
    await ctx.db.insert("orgSettings", {
      key: "org",
      lowStockThreshold: 15,
      publicRequests: { kind: "open" },
    });
  });
  const asStaff = t.withIdentity({ subject: "staff_1" });
  const schoolId = await asStaff.mutation(api.schools.createSchool, {
    name: "Joy School",
    address: "1 Main Street",
  });
  return { t, asStaff, schoolId };
}

async function mintInvite(
  asStaff: Awaited<ReturnType<typeof createStaffTest>>["asStaff"],
  schoolId: Awaited<ReturnType<typeof createStaffTest>>["schoolId"],
) {
  const created = await asStaff.mutation(api.schoolRequestInvites.create, {
    schoolId,
  });
  return created.token;
}

async function insertTitle(
  t: Awaited<ReturnType<typeof createStaffTest>>["t"],
  {
    isbn = "1",
    quantityOnHand = 10,
    notes,
  }: {
    isbn?: string;
    quantityOnHand?: number;
    notes?: string;
  } = {},
) {
  return await t.run(async (ctx) =>
    ctx.db.insert("titles", {
      title: `Book ${isbn}`,
      author: "Ann",
      isbn,
      quantityOnHand,
      activeReservedQuantity: 0,
      reorderNeeded: false,
      ...(notes === undefined ? {} : { notes }),
    }),
  );
}

function requestArgs({
  isbn = "1",
  quantity = 1,
  schoolName = "Joy School",
  address = "1 Main Street",
  inviteToken,
  idempotencyKey,
  email = "pat@example.com",
}: {
  isbn?: string;
  quantity?: number;
  schoolName?: string;
  address?: string;
  inviteToken?: string;
  idempotencyKey?: string;
  email?: string;
} = {}) {
  return {
    schoolName,
    address,
    contactName: "Pat Reader",
    email,
    lines: [{ isbn, quantity }],
    ...(inviteToken === undefined ? {} : { inviteToken }),
    ...(idempotencyKey === undefined ? {} : { idempotencyKey }),
  };
}

describe("school requests", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("keeps the public list empty and rejects submit while requests are paused", async () => {
    const t = convexTest(schema, modules);
    await insertTitle(t);
    expect(await t.query(api.titles.listRequestable, {})).toEqual([]);
    await expect(
      t.mutation(internal.schoolRequests.internalSubmit, requestArgs()),
    ).resolves.toEqual({
      kind: "closed",
      message: "Public book requests are closed",
    });
  });

  it("rejects submit and hides titles without a valid invitation", async () => {
    const { t, asStaff, schoolId } = await createStaffTest();
    await insertTitle(t);
    expect(await t.query(api.titles.listRequestable, {})).toEqual([]);
    await expect(
      t.mutation(internal.schoolRequests.internalSubmit, requestArgs()),
    ).resolves.toEqual({ kind: "invalidInvite" });
    const token = await mintInvite(asStaff, schoolId);
    expect(await t.query(api.titles.listRequestable, { inviteToken: token })).toEqual(
      [
        {
          title: "Book 1",
          author: "Ann",
          isbn: "1",
          availableQuantity: 10,
        },
      ],
    );
  });

  it("matches a hyphenated request ISBN to a digit-only catalog ISBN", async () => {
    const { t, asStaff, schoolId } = await createStaffTest();
    await insertTitle(t, { isbn: "9780823456386", quantityOnHand: 4 });
    const result = await t.mutation(
      internal.schoolRequests.internalSubmit,
      requestArgs({
        isbn: "978-0823456386",
        quantity: 1,
        inviteToken: await mintInvite(asStaff, schoolId),
      }),
    );
    expect(result).toEqual({
      kind: "submitted",
      reference: expect.stringMatching(/^JFB-/),
    });
    const titles = await t.run(async (ctx) => ctx.db.query("titles").collect());
    expect(titles[0]?.activeReservedQuantity).toBe(1);
  });

  it("matches a digit-only request ISBN to a hyphenated catalog ISBN", async () => {
    const { t, asStaff, schoolId } = await createStaffTest();
    await insertTitle(t, { isbn: "978-0823456386", quantityOnHand: 4 });
    const result = await t.mutation(
      internal.schoolRequests.internalSubmit,
      requestArgs({
        isbn: "9780823456386",
        quantity: 1,
        inviteToken: await mintInvite(asStaff, schoolId),
      }),
    );
    expect(result).toEqual({
      kind: "submitted",
      reference: expect.stringMatching(/^JFB-/),
    });
    const titles = await t.run(async (ctx) => ctx.db.query("titles").collect());
    expect(titles[0]?.activeReservedQuantity).toBe(1);
  });

  it("treats hyphenated and digit ISBNs as the same request line", async () => {
    const { t, asStaff, schoolId } = await createStaffTest();
    await insertTitle(t, { isbn: "9780823456386", quantityOnHand: 4 });
    await expect(
      t.mutation(internal.schoolRequests.internalSubmit, {
        schoolName: "Joy School",
        address: "1 Main Street",
        contactName: "Pat Reader",
        email: "pat@example.com",
        inviteToken: await mintInvite(asStaff, schoolId),
        lines: [
          { isbn: "978-0823456386", quantity: 1 },
          { isbn: "9780823456386", quantity: 1 },
        ],
      }),
    ).resolves.toEqual({ kind: "duplicateTitle" });
  });

  it("reserves copies and restores availability when declined", async () => {
    const { t, asStaff, schoolId } = await createStaffTest();
    const titleId = await insertTitle(t, { notes: "Private note" });
    const result = await t.mutation(
      internal.schoolRequests.internalSubmit,
      requestArgs({
        quantity: 6,
        inviteToken: await mintInvite(asStaff, schoolId),
      }),
    );
    expect(result).toEqual({
      kind: "submitted",
      reference: expect.stringMatching(/^JFB-[A-Z0-9]{8}$/),
    });

    let title = await t.run(async (ctx) => ctx.db.get(titleId));
    expect(title).toEqual(
      expect.objectContaining({
        quantityOnHand: 10,
        activeReservedQuantity: 6,
      }),
    );
    const remainingToken = await mintInvite(asStaff, schoolId);
    expect(
      await t.query(api.titles.listRequestable, {
        inviteToken: remainingToken,
      }),
    ).toEqual([
      {
        title: "Book 1",
        author: "Ann",
        isbn: "1",
        availableQuantity: 4,
      },
    ]);

    const active = await asStaff.query(api.schoolRequests.listActive, {});
    await asStaff.mutation(api.schoolRequests.resolveRequest, {
      requestId: active[0]._id,
      resolution: "declined",
    });

    title = await t.run(async (ctx) => ctx.db.get(titleId));
    expect(title).toEqual(
      expect.objectContaining({
        quantityOnHand: 10,
        activeReservedQuantity: 0,
      }),
    );
    expect(
      await t.query(api.titles.listRequestable, {
        inviteToken: remainingToken,
      }),
    ).toEqual([
      {
        title: "Book 1",
        author: "Ann",
        isbn: "1",
        availableQuantity: 10,
      },
    ]);
  });

  it("accepts the remaining four copies and rejects over-reservation", async () => {
    const { t, asStaff, schoolId } = await createStaffTest();
    const titleId = await insertTitle(t);
    await t.mutation(
      internal.schoolRequests.internalSubmit,
      requestArgs({
        quantity: 6,
        inviteToken: await mintInvite(asStaff, schoolId),
      }),
    );
    await t.mutation(
      internal.schoolRequests.internalSubmit,
      requestArgs({
        quantity: 4,
        schoolName: "Second School",
        address: "2 Main Street",
        inviteToken: await mintInvite(asStaff, schoolId),
      }),
    );
    await expect(
      t.mutation(
        internal.schoolRequests.internalSubmit,
        requestArgs({
          quantity: 1,
          schoolName: "Third School",
          address: "3 Main Street",
          inviteToken: await mintInvite(asStaff, schoolId),
        }),
      ),
    ).resolves.toEqual({ kind: "copiesUnavailable" });

    const title = await t.run(async (ctx) => ctx.db.get(titleId));
    expect(title).toEqual(
      expect.objectContaining({
        quantityOnHand: 10,
        activeReservedQuantity: 10,
      }),
    );
  });

  it("attaches the invited school even when typed details differ", async () => {
    const { t, asStaff, schoolId } = await createStaffTest();
    await insertTitle(t);
    await t.mutation(
      internal.schoolRequests.internalSubmit,
      requestArgs({
        schoolName: "Unknown School",
        address: "8 Oak Street",
        inviteToken: await mintInvite(asStaff, schoolId),
      }),
    );

    const active = await asStaff.query(api.schoolRequests.listActive, {});
    expect(active[0]).toEqual(
      expect.objectContaining({
        schoolId,
        schoolName: "Joy School",
        schoolAddress: "1 Main Street",
        matchStatus: "attached",
      }),
    );
    expect(await asStaff.query(api.schoolRequests.listExceptions, {})).toEqual(
      [],
    );
  });

  it("refuses a second submit with a used invitation", async () => {
    const { t, asStaff, schoolId } = await createStaffTest();
    await insertTitle(t);
    const inviteToken = await mintInvite(asStaff, schoolId);
    await t.mutation(
      internal.schoolRequests.internalSubmit,
      requestArgs({ inviteToken }),
    );
    await expect(
      t.mutation(
        internal.schoolRequests.internalSubmit,
        requestArgs({ inviteToken, email: "other@example.com" }),
      ),
    ).resolves.toEqual({ kind: "invalidInvite" });
  });

  it("lists an attached request when its reservation is in shortage", async () => {
    const { t, asStaff, schoolId } = await createStaffTest();
    const titleId = await insertTitle(t);
    await t.mutation(
      internal.schoolRequests.internalSubmit,
      requestArgs({
        quantity: 6,
        inviteToken: await mintInvite(asStaff, schoolId),
      }),
    );
    await t.run(async (ctx) => {
      await ctx.db.patch(titleId, { quantityOnHand: 4 });
    });

    const exceptions = await asStaff.query(
      api.schoolRequests.listExceptions,
      {},
    );
    expect(exceptions).toHaveLength(1);
    expect(exceptions[0]).toEqual(
      expect.objectContaining({
        matchStatus: "attached",
        hasShortage: true,
      }),
    );
    expect(exceptions[0].lines[0].shortage).toBe(true);
  });

  it("cancels a request and releases its reservations", async () => {
    const { t, asStaff, schoolId } = await createStaffTest();
    const titleId = await insertTitle(t);
    await t.mutation(
      internal.schoolRequests.internalSubmit,
      requestArgs({
        quantity: 3,
        inviteToken: await mintInvite(asStaff, schoolId),
      }),
    );
    const active = await asStaff.query(api.schoolRequests.listActive, {});
    await asStaff.mutation(api.schoolRequests.resolveRequest, {
      requestId: active[0]._id,
      resolution: "cancelled",
    });
    await asStaff.mutation(api.schoolRequests.resolveRequest, {
      requestId: active[0]._id,
      resolution: "cancelled",
    });

    const title = await t.run(async (ctx) => ctx.db.get(titleId));
    const reservations = await t.run(async (ctx) =>
      ctx.db.query("reservations").collect(),
    );
    expect(title?.activeReservedQuantity).toBe(0);
    expect(reservations[0].active).toBe(false);
  });

  it("does not double-reserve a repeated idempotency key", async () => {
    const { t, asStaff, schoolId } = await createStaffTest();
    const titleId = await insertTitle(t);
    const args = requestArgs({
      quantity: 2,
      idempotencyKey: "request-key",
      inviteToken: await mintInvite(asStaff, schoolId),
    });
    const first = await t.mutation(
      internal.schoolRequests.internalSubmit,
      args,
    );
    const second = await t.mutation(
      internal.schoolRequests.internalSubmit,
      args,
    );

    const title = await t.run(async (ctx) => ctx.db.get(titleId));
    const reservations = await t.run(async (ctx) =>
      ctx.db.query("reservations").collect(),
    );
    expect(second).toEqual(first);
    expect(title?.activeReservedQuantity).toBe(2);
    expect(reservations).toHaveLength(1);
  });

  it("keeps submission internal and protects staff operations", async () => {
    const t = convexTest(schema, modules);
    expect("internalSubmit" in api.schoolRequests).toBe(false);
    expect("internalConsumeRateLimit" in api.schoolRequests).toBe(false);
    await t.run(async (ctx) => {
      await ctx.db.insert("orgSettings", {
        key: "org",
        lowStockThreshold: 15,
        publicRequests: { kind: "open" },
      });
    });
    await insertTitle(t);
    await t.mutation(internal.staff.seedStaff, {
      clerkId: "staff_1",
      email: "coo@example.com",
    });
    const asStaff = t.withIdentity({ subject: "staff_1" });
    const schoolId = await asStaff.mutation(api.schools.createSchool, {
      name: "Joy School",
      address: "1 Main Street",
    });
    await t.mutation(
      internal.schoolRequests.internalSubmit,
      requestArgs({ inviteToken: await mintInvite(asStaff, schoolId) }),
    );
    const requests = await t.run(async (ctx) =>
      ctx.db.query("schoolRequests").collect(),
    );
    await expect(t.query(api.schoolRequests.listActive, {})).rejects.toThrow(
      "Authentication required",
    );
    await expect(
      t.mutation(api.schoolRequests.resolveRequest, {
        requestId: requests[0]._id,
        resolution: "declined",
      }),
    ).rejects.toThrow("Authentication required");
    await expect(
      t
        .withIdentity({ subject: "user_1" })
        .query(api.schoolRequests.listExceptions, {}),
    ).rejects.toThrow("Staff membership required");
  });

  it("rejects direct HTTP submission without the shared secret", async () => {
    const t = convexTest(schema, modules);
    const response = await t.fetch("/school-requests", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(requestArgs()),
    });

    expect(response.status).toBe(403);
    expect(await response.json()).toEqual({
      error: "Request service unavailable",
    });
  });

  it("returns 503 with the hold message when public requests are paused", async () => {
    vi.stubEnv("SCHOOL_REQUEST_SHARED_SECRET", "secret");
    const t = convexTest(schema, modules);
    await t.run(async (ctx) => {
      await ctx.db.insert("orgSettings", {
        key: "org",
        lowStockThreshold: 15,
        publicRequests: {
          kind: "paused",
          message: "Hold until the count is done",
        },
      });
    });
    await insertTitle(t);
    const response = await t.fetch("/school-requests", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-school-request-secret": "secret",
      },
      body: JSON.stringify(requestArgs()),
    });

    expect(response.status).toBe(503);
    expect(await response.json()).toEqual({
      error: "Hold until the count is done",
    });
  });

  it("rejects repeated HTTP submissions from one email without blocking another", async () => {
    vi.stubEnv("SCHOOL_REQUEST_SHARED_SECRET", "secret");
    const { t, asStaff, schoolId } = await createStaffTest();
    await insertTitle(t, { quantityOnHand: 20 });
    const headers = {
      "content-type": "application/json",
      "x-school-request-secret": "secret",
    };

    for (let attempt = 0; attempt < 5; attempt += 1) {
      const allowed = await t.fetch("/school-requests", {
        method: "POST",
        headers,
        body: JSON.stringify(
          requestArgs({
            quantity: 1,
            inviteToken: await mintInvite(asStaff, schoolId),
          }),
        ),
      });
      expect(allowed.status).toBe(201);
    }

    const limited = await t.fetch("/school-requests", {
      method: "POST",
      headers,
      body: JSON.stringify(
        requestArgs({
          quantity: 1,
          inviteToken: await mintInvite(asStaff, schoolId),
        }),
      ),
    });
    expect(limited.status).toBe(429);
    expect(limited.headers.get("Retry-After")).toMatch(/^[1-9]\d*$/);
    expect(await limited.json()).toEqual({
      error: "Please wait a few minutes before submitting another request.",
    });

    const otherEmail = await t.fetch("/school-requests", {
      method: "POST",
      headers,
      body: JSON.stringify(
        requestArgs({
          quantity: 1,
          email: "other@example.com",
          inviteToken: await mintInvite(asStaff, schoolId),
        }),
      ),
    });
    expect(otherEmail.status).toBe(201);

    const stored = await t.run(async (ctx) =>
      ctx.db.query("schoolRequests").collect(),
    );
    expect(stored).toHaveLength(6);
  });

  it("keeps the anonymous title projection minimal", async () => {
    const { t, asStaff, schoolId } = await createStaffTest();
    await insertTitle(t, { notes: "Private note" });
    const requestable = await t.query(api.titles.listRequestable, {
      inviteToken: await mintInvite(asStaff, schoolId),
    });
    expect(requestable).toEqual([
      {
        title: "Book 1",
        author: "Ann",
        isbn: "1",
        availableQuantity: 10,
      },
    ]);
    expect(requestable[0]).not.toHaveProperty("quantityOnHand");
    expect(requestable[0]).not.toHaveProperty("notes");
  });
});
