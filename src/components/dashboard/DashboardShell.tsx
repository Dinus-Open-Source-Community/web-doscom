"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { logoutAction } from "@/lib/auth-actions";
import { Icon } from "../ui";

type DashboardShellProps = {
  user: {
    name: string;
    email: string;
    memberSince: string;
  };
};

const NAV_ITEMS = [{ href: "/dashboard", label: "Ringkasan" }];

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");

export function DashboardShell({ user }: DashboardShellProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const menuId = useId();
  const profileRef = useRef<HTMLDivElement>(null);
  const profileButtonRef = useRef<HTMLButtonElement>(null);
  const sidebarRef = useRef<HTMLDivElement>(null);
  const drawerTriggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const onPointerDown = (event: MouseEvent) => {
      if (profileRef.current?.contains(event.target as Node)) return;
      setMenuOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      profileButtonRef.current?.focus();
    };

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!drawerOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setDrawerOpen(false);
      drawerTriggerRef.current?.focus();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    sidebarRef.current
      ?.querySelector<HTMLElement>("a[href], button:not([disabled])")
      ?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [drawerOpen]);

  const closeDrawer = () => {
    setDrawerOpen(false);
    drawerTriggerRef.current?.focus();
  };

  return (
    <div className="dash-shell">
      <div
        id="dash-sidebar"
        ref={sidebarRef}
        className={`dash-sidebar${drawerOpen ? " is-open" : ""}`}
      >
        <Link href="/" className="dash-brand">
          <img src="/logo-doscom.svg" alt="" width={100} height={140} />
          <span>DOSCOM</span>
        </Link>

        <nav className="dash-nav" aria-label="Menu dashboard">
          <p className="dash-nav-label">Menu</p>
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="dash-nav-item"
              aria-current="page"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="dash-profile" ref={profileRef}>
          <button
            ref={profileButtonRef}
            type="button"
            className="dash-profile-btn"
            aria-expanded={menuOpen}
            aria-controls={menuId}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="dash-avatar" aria-hidden="true">
              {initials(user.name)}
            </span>
            <span className="dash-profile-name">{user.name}</span>
            <Icon name="chevron-up-down" size={16} className="dash-chevron" />
          </button>

          <div id={menuId} className="dash-menu" hidden={!menuOpen}>
            <div className="dash-menu-head">
              <span className="dash-avatar" aria-hidden="true">
                {initials(user.name)}
              </span>
              <div className="dash-menu-identity">
                <div className="dash-menu-name">{user.name}</div>
                <div className="dash-menu-email">{user.email}</div>
              </div>
            </div>
            <p className="dash-menu-meta">Terdaftar sejak {user.memberSince}</p>
            <div className="dash-menu-sep" />
            <form action={logoutAction}>
              <button type="submit" className="dash-menu-item">
                <Icon name="logout" size={16} />
                <span>Keluar dari akun</span>
              </button>
            </form>
          </div>
        </div>
      </div>

      {drawerOpen && (
        <button
          type="button"
          className="dash-backdrop"
          aria-label="Tutup menu"
          onClick={closeDrawer}
        />
      )}

      <main className="dash-main">
        <header className="dash-header">
          <div className="dash-header-leading">
            <button
              ref={drawerTriggerRef}
              type="button"
              className="dash-menu-trigger"
              aria-expanded={drawerOpen}
              aria-controls="dash-sidebar"
              onClick={() => setDrawerOpen(true)}
            >
              <Icon name="menu" size={18} />
              <span>Menu</span>
            </button>
            <h1 className="dash-title">Dashboard</h1>
          </div>
          <Link href="/" className="dash-home-link">
            Kembali ke beranda
          </Link>
        </header>

        <div className="dash-body">
          <section className="dash-empty">
            <h2 className="dash-empty-title">Belum ada konten</h2>
            <p className="dash-empty-text">
              Fitur dashboard belum dibangun. Setelah fitur pertama ditambahkan,
              ringkasannya muncul di sini.
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
