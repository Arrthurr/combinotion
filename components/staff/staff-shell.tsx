"use client";

import { UserButton } from "@clerk/nextjs";
import {
  BarChart3,
  BookOpen,
  Boxes,
  Building2,
  CalendarDays,
  ClipboardCheck,
  ClipboardList,
  ChevronRight,
  Home,
  Inbox,
  LayoutDashboard,
  Menu,
  PackageCheck,
  Settings,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import type { Route } from "next";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import { BrandLogo } from "@/components/brand-logo";
import { Button, Dialog } from "@/components/graphical";

type NavGroup = {
  label: string;
  items: readonly { href: Route; label: string; icon: LucideIcon }[];
};

const navGroups: readonly NavGroup[] = [
  {
    label: "Workspace",
    items: [
      { href: "/books", label: "Books", icon: BookOpen },
      { href: "/inventory", label: "Inventory", icon: Boxes },
      { href: "/orders", label: "Orders", icon: PackageCheck },
      { href: "/requests", label: "Requests", icon: ClipboardList },
      { href: "/visits", label: "Visits", icon: CalendarDays },
      { href: "/views", label: "Views", icon: LayoutDashboard },
    ],
  },
  {
    label: "Directory",
    items: [
      { href: "/people", label: "People", icon: Users },
      { href: "/schools", label: "Schools", icon: Building2 },
    ],
  },
  {
    label: "Insights",
    items: [
      { href: "/reviews", label: "Reviews", icon: ClipboardCheck },
      { href: "/intake", label: "Incoming forms", icon: Inbox },
      { href: "/reports", label: "Reports", icon: BarChart3 },
    ],
  },
];

function Brand() {
  return (
    <Link
      className="brand"
      href="/books"
      aria-label="Joy for Books operations home"
    >
      <BrandLogo />
      <small>Operations</small>
    </Link>
  );
}

export function StaffShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const currentItem = navGroups
    .flatMap((group) => group.items)
    .find(
      (item) => pathname === item.href || pathname.startsWith(`${item.href}/`),
    );

  return (
    <div className="staff-shell">
      <Dialog.Root open={menuOpen} onOpenChange={setMenuOpen}>
        <header className="mobile-header">
          <Brand />
          <Dialog.Trigger
            render={<Button variant="ghost" className="icon-button" />}
            aria-label="Open navigation"
          >
            <Menu size={20} aria-hidden="true" />
          </Dialog.Trigger>
        </header>
        <Dialog.Portal>
          <Dialog.Backdrop className="sidebar-scrim" />
          <Dialog.Popup
            className="sidebar mobile-sidebar"
            style={{
              position: "fixed",
              inset: "0 auto 0 0",
              width: 272,
              maxWidth: "85vw",
              height: "100dvh",
              maxHeight: "100dvh",
              transform: "none",
              translate: "none",
              borderRadius: "var(--radius-zero)",
              padding: "var(--space-l)",
            }}
          >
            <Dialog.Title className="sr-only">Staff navigation</Dialog.Title>
            <Dialog.Close
              className="navigation-close"
              aria-label="Close navigation"
            >
              <X size={18} aria-hidden="true" />
            </Dialog.Close>
            <Navigation
              pathname={pathname}
              onNavigate={() => setMenuOpen(false)}
            />
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
      <aside className="sidebar desktop-sidebar">
        <Navigation pathname={pathname} />
      </aside>
      <div className="staff-content">
        <div className="staff-topbar">
          <div className="breadcrumbs">
            <Home size={16} aria-hidden="true" />
            <span>Workspace</span>
            <ChevronRight size={13} aria-hidden="true" />
            <strong>{currentItem?.label ?? "Settings"}</strong>
          </div>
          <span className="workspace-label">Joy for Books operations</span>
        </div>
        {children}
      </div>
    </div>
  );
}

function Navigation({
  pathname,
  onNavigate,
}: {
  pathname: string;
  onNavigate?: () => void;
}) {
  return (
    <>
      <Brand />
      <nav aria-label="Staff navigation">
        {navGroups.map((group) => (
          <div className="nav-group" key={group.label}>
            <p>{group.label}</p>
            {group.items.map((item) => {
              const Icon = item.icon;
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={active ? "active" : undefined}
                  aria-current={active ? "page" : undefined}
                  onClick={onNavigate}
                >
                  <Icon size={18} strokeWidth={1.8} aria-hidden="true" />
                  {item.label}
                  {active ? (
                    <ChevronRight
                      className="nav-current-icon"
                      size={14}
                      aria-hidden="true"
                    />
                  ) : null}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>
      <div className="sidebar-footer">
        <Link
          href="/settings"
          className={pathname.startsWith("/settings") ? "active" : undefined}
          aria-current={pathname.startsWith("/settings") ? "page" : undefined}
          onClick={onNavigate}
        >
          <Settings size={18} strokeWidth={1.8} aria-hidden="true" /> Settings
        </Link>
        <div className="account-row">
          <UserButton afterSignOutUrl="/" />
          <span>
            <strong>Staff account</strong>
            <small>Joy for Books</small>
          </span>
        </div>
      </div>
    </>
  );
}
