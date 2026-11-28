"use client";

import { useMutation } from "convex/react";
import { useRef, useState, type ReactNode } from "react";
import { api } from "@/convex/_generated/api";
import type { Id } from "@/convex/_generated/dataModel";
import { ROLES, type Role } from "@/lib/domain/types";

function fieldsFrom(container: HTMLElement) {
  const data = new FormData();
  for (const element of container.querySelectorAll("input, textarea, select")) {
    const field = element as HTMLInputElement;
    if (!field.name) {
      continue;
    }
    if (field.type === "checkbox" || field.type === "radio") {
      if (field.checked) {
        data.append(field.name, field.value || "on");
      }
      continue;
    }
    data.set(field.name, field.value);
  }
  return data;
}

function resetFields(container: HTMLElement) {
  for (const element of container.querySelectorAll("input, textarea, select")) {
    const field = element as HTMLInputElement;
    if (field.type === "checkbox" || field.type === "radio") {
      field.checked = field.defaultChecked;
    } else {
      field.value = field.defaultValue;
    }
  }
}

function InlineCreateBox({
  summary,
  children,
}: {
  summary: string;
  children: ReactNode;
}) {
  return (
    <details>
      <summary>{summary}</summary>
      <div className="card stack">{children}</div>
    </details>
  );
}

const roleLabels = {
  donor: "Donor",
  professional: "Professional contact",
  volunteer: "Volunteer",
  schoolStaff: "School staff",
  board: "Board member",
  reader: "Reader",
  reviewer: "Reviewer",
} as const;

export function InlineCreateSchool({
  onCreated,
}: {
  onCreated: (schoolId: Id<"schools">) => void;
}) {
  const createSchool = useMutation(api.schools.createSchool);
  const fields = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState("");

  async function create() {
    const container = fields.current;
    if (!container) {
      return;
    }
    const data = fieldsFrom(container);
    setStatus("Saving school…");
    try {
      const schoolId = await createSchool({
        name: String(data.get("name") ?? ""),
        address: String(data.get("address") ?? ""),
      });
      resetFields(container);
      onCreated(schoolId);
      setStatus("School created and selected.");
    } catch (error) {
      setStatus(
        error instanceof Error ? error.message : "Could not create school.",
      );
    }
  }

  return (
    <InlineCreateBox summary="Create a school without leaving this visit">
      <div ref={fields} className="stack">
        <label>
          New school name
          <input name="name" />
        </label>
        <label>
          New school address
          <textarea name="address" />
        </label>
      </div>
      <button className="button" type="button" onClick={() => void create()}>
        Create and select school
      </button>
      <p className="muted" role="status" aria-live="polite">
        {status}
      </p>
    </InlineCreateBox>
  );
}

export function InlineCreatePerson({
  defaultRole,
  selectionLabel,
  onCreated,
}: {
  defaultRole: Role;
  selectionLabel: string;
  onCreated: (created: { personId: Id<"people">; name: string }) => void;
}) {
  const createPerson = useMutation(api.people.createPerson);
  const fields = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState("");

  async function create() {
    const container = fields.current;
    if (!container) {
      return;
    }
    const data = fieldsFrom(container);
    const roles = ROLES.filter((role) => data.get(role) === "on");
    if (roles.length === 0) {
      setStatus("Choose at least one role.");
      return;
    }
    const name = String(data.get("name") ?? "");
    setStatus("Saving person…");
    try {
      const personId = await createPerson({
        name,
        email: String(data.get("email") ?? ""),
        roles,
      });
      resetFields(container);
      onCreated({ personId, name });
      setStatus(`Person created and selected as ${selectionLabel}.`);
    } catch (error) {
      setStatus(
        error instanceof Error ? error.message : "Could not create person.",
      );
    }
  }

  return (
    <InlineCreateBox
      summary={`Create a ${selectionLabel} without leaving this visit`}
    >
      <div ref={fields} className="stack">
        <label>
          New person name
          <input name="name" />
        </label>
        <label>
          New person email
          <input name="email" type="email" />
        </label>
        <fieldset>
          <legend>New person roles</legend>
          <div className="row">
            {ROLES.map((role) => (
              <label key={role}>
                <input
                  defaultChecked={role === defaultRole}
                  name={role}
                  type="checkbox"
                />
                {roleLabels[role]}
              </label>
            ))}
          </div>
        </fieldset>
      </div>
      <button className="button" type="button" onClick={() => void create()}>
        Create and select person
      </button>
      <p className="muted" role="status" aria-live="polite">
        {status}
      </p>
    </InlineCreateBox>
  );
}

export function InlineCreateTitle({
  onCreated,
}: {
  onCreated: (titleId: Id<"titles">) => void;
}) {
  const createTitle = useMutation(api.titles.createTitle);
  const fields = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState("");

  async function create() {
    const container = fields.current;
    if (!container) {
      return;
    }
    const data = fieldsFrom(container);
    setStatus("Saving title…");
    try {
      const titleId = await createTitle({
        title: String(data.get("title") ?? ""),
        author: String(data.get("author") ?? ""),
        isbn: String(data.get("isbn") ?? ""),
      });
      resetFields(container);
      onCreated(titleId);
      setStatus("Title created and selected.");
    } catch (error) {
      setStatus(
        error instanceof Error ? error.message : "Could not create title.",
      );
    }
  }

  return (
    <InlineCreateBox summary="Create a title without leaving this visit">
      <div ref={fields} className="stack">
        <label>
          New title
          <input name="title" />
        </label>
        <label>
          New title author
          <input name="author" />
        </label>
        <label>
          New title ISBN
          <input name="isbn" />
        </label>
      </div>
      <button className="button" type="button" onClick={() => void create()}>
        Create and select title
      </button>
      <p className="muted" role="status" aria-live="polite">
        {status}
      </p>
    </InlineCreateBox>
  );
}
