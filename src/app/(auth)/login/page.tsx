import type { Metadata } from "next";
import Link from "next/link";
import { AuthForm } from "@/components/auth/AuthForm";

export const metadata: Metadata = {
  title: "Masuk | DOSCOM",
  description: "Masuk ke dashboard DOSCOM.",
};

export default function LoginPage() {
  return (
    <>
      <h1>Masuk</h1>
      <p className="auth-lead">Gunakan email dan kata sandi akunmu.</p>
      <AuthForm mode="login" />
      <p className="auth-switch">
        Belum punya akun? <Link href="/register">Daftar</Link>
      </p>
    </>
  );
}
