"use client";

import Link from "next/link";
import { navigationItems } from "../../data/navigation";
import { Icon } from "../ui";

type StickyNavProps = {
  isFloating: boolean;
  isHidden?: boolean;
  onOpenMenu: () => void;
};

export function StickyNav({
  isFloating,
  isHidden = false,
  onOpenMenu,
}: StickyNavProps) {
  const navClassName = [
    isFloating ? "is-floating" : "",
    isHidden ? "is-hidden" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <nav
      id="stickyNav"
      aria-label="Main navigation"
      aria-hidden={isHidden || undefined}
      className={navClassName || undefined}
    >
      <div className="sticky-nav-shell">
        <div className="sticky-nav-inner">
          <a href="#home" className="sticky-brand" aria-label="DOSCOM Home">
            <img src="/logo-doscom.svg" alt="DOSCOM Logo" />
            <span>DOSCOM</span>
          </a>

          <div className="sticky-nav-links">
            {navigationItems.map((item) => (
              <a key={item.href} href={item.href} className="sticky-nav-link">
                {item.label}
              </a>
            ))}
          </div>

          <div className="sticky-nav-actions">
            <Link href="/login" className="sticky-nav-login">
              Masuk
            </Link>
            <a
              href="mailto:doscom.go@gmail.com?subject=Gabung%20DOSCOM"
              className="sticky-cta-btn"
            >
              Gabung Sekarang
            </a>
            <button
              type="button"
              onClick={onOpenMenu}
              className="sticky-mobile-trigger"
              aria-label="Open mobile menu"
            >
              <Icon name="menu" size={24} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
