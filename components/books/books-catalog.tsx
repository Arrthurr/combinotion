"use client";

import Link from "next/link";
import { useQuery } from "convex/react";
import { useState } from "react";
import {
  ArrowDownAZ,
  ArrowUpRight,
  BookOpen,
  Boxes,
  CircleAlert,
  Bookmark,
  Search,
} from "lucide-react";
import { api } from "@/convex/_generated/api";
import type { Doc } from "@/convex/_generated/dataModel";
import type { InventoryReview } from "@/lib/domain/types";
import { Button, Input } from "@/components/graphical";

const convexConfigured = Boolean(process.env.NEXT_PUBLIC_CONVEX_URL);
type CatalogTitle = Doc<"titles"> & InventoryReview;
type StockFilter = "all" | "available" | "attention";

function needsAttention(title: CatalogTitle) {
  return (
    title.shortage ||
    title.lowStock ||
    title.reorderNeeded ||
    title.availableQuantity === 0
  );
}

export function BooksCatalog() {
  if (!convexConfigured) {
    return (
      <section className="card">
        <h2>Getting started</h2>
        <p className="muted">
          Connect Convex to see your titles, available copies, and inventory
          status.
        </p>
      </section>
    );
  }
  return <BooksCatalogLive />;
}

function BooksCatalogLive() {
  const titles = useQuery(api.inventory.listReview);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<StockFilter>("all");
  const [ascending, setAscending] = useState(true);
  const loading = titles === undefined;
  const rows = titles ?? [];
  const visible = rows
    .filter((title) => {
      const matchesSearch = `${title.title} ${title.author} ${title.isbn}`
        .toLowerCase()
        .includes(search.trim().toLowerCase());
      return (
        matchesSearch &&
        (filter === "all" ||
          (filter === "available"
            ? title.availableQuantity > 0
            : needsAttention(title)))
      );
    })
    .sort((a, b) =>
      ascending
        ? a.title.localeCompare(b.title)
        : b.title.localeCompare(a.title),
    );
  const stats = [
    { label: "Total titles", value: rows.length, icon: BookOpen },
    {
      label: "Available copies",
      value: rows.reduce((sum, title) => sum + title.availableQuantity, 0),
      icon: Boxes,
    },
    {
      label: "Reserved copies",
      value: rows.reduce((sum, title) => sum + title.activeReservedQuantity, 0),
      icon: Bookmark,
    },
    {
      label: "Needs attention",
      value: rows.filter(needsAttention).length,
      icon: CircleAlert,
    },
  ];

  return (
    <>
      <section
        className="catalog-metrics"
        aria-label="Catalog summary"
        aria-busy={loading}
      >
        {stats.map(({ label, value, icon: Icon }) => (
          <article className="metric-card" key={label}>
            <div className="metric-label">
              <span>{label}</span>
              <Icon size={18} strokeWidth={1.7} aria-hidden="true" />
            </div>
            <strong className="metric-value">
              {loading ? "—" : value.toLocaleString()}
            </strong>
          </article>
        ))}
      </section>
      <section
        className="catalog-panel"
        aria-labelledby="catalog-heading"
        aria-busy={loading}
      >
        <div className="catalog-panel-heading">
          <div className="row">
            <h2 id="catalog-heading">All books</h2>
            {!loading ? (
              <span className="count-badge">{rows.length}</span>
            ) : null}
          </div>
          <Link href="/inventory" className="text-link">
            Review inventory <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
        <div className="catalog-toolbar">
          <div
            className="catalog-filters"
            role="group"
            aria-label="Filter books by stock"
          >
            {(
              [
                ["all", "All titles"],
                ["available", "Available"],
                ["attention", "Needs attention"],
              ] as const
            ).map(([value, label]) => (
              <button
                type="button"
                key={value}
                aria-pressed={filter === value}
                onClick={() => setFilter(value)}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="catalog-search-actions">
            <div className="catalog-search">
              <Search size={16} aria-hidden="true" />
              <Input
                type="search"
                aria-label="Search books"
                placeholder="Title, author, or ISBN"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>
            <Button
              variant="secondary"
              className="catalog-sort"
              aria-label={
                ascending ? "Sort titles Z to A" : "Sort titles A to Z"
              }
              onClick={() => setAscending(!ascending)}
            >
              <ArrowDownAZ size={17} aria-hidden="true" />
            </Button>
          </div>
        </div>
        <div
          className="table-scroll"
          role="region"
          aria-label="Book catalog table"
          tabIndex={0}
        >
          <table className="catalog-table">
            <thead>
              <tr>
                <th
                  scope="col"
                  aria-sort={ascending ? "ascending" : "descending"}
                >
                  Book title
                </th>
                <th scope="col">ISBN</th>
                <th scope="col">On hand</th>
                <th scope="col">Reserved</th>
                <th scope="col">Available</th>
                <th scope="col">Status</th>
                <th scope="col">
                  <span className="sr-only">Open book</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {visible.map((title) => {
                const status = title.shortage
                  ? "Shortage"
                  : title.availableQuantity === 0
                    ? "Unavailable"
                    : title.reorderNeeded
                      ? "Reorder needed"
                      : title.lowStock
                        ? "Low stock"
                        : "In stock";
                return (
                  <tr key={title._id}>
                    <th scope="row">
                      <Link
                        href={`/books/${title._id}`}
                        className="catalog-book"
                      >
                        <span className="book-thumbnail" aria-hidden="true">
                          {title.coverUrl ? (
                            <img src={title.coverUrl} alt="" loading="lazy" />
                          ) : (
                            <BookOpen size={22} strokeWidth={1.5} />
                          )}
                        </span>
                        <span>
                          <strong>{title.title}</strong>
                          <small>{title.author}</small>
                        </span>
                      </Link>
                    </th>
                    <td className="isbn-cell">{title.isbn}</td>
                    <td className="number-cell">
                      {title.quantityOnHand.toLocaleString()}
                    </td>
                    <td className="number-cell muted">
                      {title.activeReservedQuantity.toLocaleString()}
                    </td>
                    <td className="number-cell available-cell">
                      {title.availableQuantity.toLocaleString()}
                    </td>
                    <td>
                      <span
                        className={`stock-badge ${title.shortage ? "stock-shortage" : needsAttention(title) ? "stock-attention" : "stock-healthy"}`}
                      >
                        <span aria-hidden="true" />
                        {status}
                      </span>
                    </td>
                    <td>
                      <Link
                        className="open-book"
                        href={`/books/${title._id}`}
                        aria-label={`Open ${title.title}`}
                      >
                        <ArrowUpRight size={18} aria-hidden="true" />
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {loading || visible.length === 0 ? (
          <div className="catalog-empty" role="status">
            <BookOpen size={28} strokeWidth={1.4} aria-hidden="true" />
            <h3>
              {loading
                ? "Loading titles…"
                : rows.length === 0
                  ? "Your catalog starts here"
                  : "No titles match"}
            </h3>
            <p className="muted">
              {loading
                ? "Retrieving your book catalog."
                : rows.length === 0
                  ? "Add your first title to start tracking books and inventory."
                  : "Try another search or stock filter."}
            </p>
            {!loading && rows.length > 0 ? (
              <Button
                variant="secondary"
                onClick={() => {
                  setSearch("");
                  setFilter("all");
                }}
              >
                Clear filters
              </Button>
            ) : null}
          </div>
        ) : null}
        <footer className="catalog-footer">
          <p role="status" aria-live="polite">
            {loading
              ? "Loading catalog"
              : `Showing ${visible.length} of ${rows.length} titles`}
          </p>
        </footer>
      </section>
    </>
  );
}
