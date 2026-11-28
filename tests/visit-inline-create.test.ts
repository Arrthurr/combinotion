import { createElement, type ReactElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { ConvexProvider, ConvexReactClient } from "convex/react";
import { describe, expect, it } from "vitest";
import {
  InlineCreatePerson,
  InlineCreateSchool,
  InlineCreateTitle,
} from "@/components/visits/inline-create";

function render(node: ReactElement) {
  return renderToStaticMarkup(
    createElement(ConvexProvider, {
      client: new ConvexReactClient("https://example.convex.cloud"),
      children: node,
    }),
  );
}

function wrappedInVisitForm(node: ReactElement) {
  return render(createElement("form", { className: "card stack" }, node));
}

describe("visit inline create", () => {
  it("does not nest a form inside the visit form", () => {
    const school = wrappedInVisitForm(
      createElement(InlineCreateSchool, { onCreated: () => {} }),
    );
    const person = wrappedInVisitForm(
      createElement(InlineCreatePerson, {
        defaultRole: "reader",
        selectionLabel: "reader",
        onCreated: () => {},
      }),
    );
    const title = wrappedInVisitForm(
      createElement(InlineCreateTitle, { onCreated: () => {} }),
    );

    expect(school.match(/<form/g)).toEqual(["<form"]);
    expect(person.match(/<form/g)).toEqual(["<form"]);
    expect(title.match(/<form/g)).toEqual(["<form"]);
    expect(school).not.toContain("<form className");
    expect(school).toContain('type="button"');
    expect(person).toContain('type="button"');
    expect(title).toContain('type="button"');
    expect(school).not.toContain(" required");
    expect(person).not.toContain(" required");
    expect(title).not.toContain(" required");
  });
});
