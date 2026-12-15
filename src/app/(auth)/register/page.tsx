import type { Metadata } from "next";
import Link from "next/link";
import { AuthForm } from "@/components/auth/AuthForm";

export const metadata: Metadata = {
  title: "Daftar | DOSCOM",
  description: "Buat akun untuk masuk ke dashboard DOSCOM.",
};

export default function RegisterPage() {
  return (
    <>
      <h1>Buat akun</h1>
      <p className="auth-lead">
        Daftar dengan email aktif untuk masuk ke dashboard DOSCOM.
      </p>
      <AuthForm mode="register" />
      <p className="auth-switch">
        Sudah punya akun? <Link href="/login">Masuk</Link>
      </p>
    </>
  );
}
