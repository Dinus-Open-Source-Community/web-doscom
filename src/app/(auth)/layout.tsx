import Link from "next/link";
import type { ReactNode } from "react";
import "@/styles/auth.css";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="auth-page">
      <div className="auth-panel">
        <Link href="/" className="auth-brand">
          <img src="/logo-with-text.svg" alt="DOSCOM" width={186} height={46} />
        </Link>

        <main className="auth-main">{children}</main>

        <Link href="/" className="auth-back">
          Kembali ke beranda
        </Link>
      </div>

      <div className="auth-visual">
        <img
          src="/hero.jpg"
          alt=""
          width={3587}
          height={2276}
          fetchPriority="high"
        />
        <div className="auth-visual-caption">
          <p>Open Your Mind with Open Source.</p>
          <span>Dinus Open Source Community</span>
        </div>
      </div>
    </div>
  );
}
