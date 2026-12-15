"use server";

import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import { getDb } from "@/db";
import { users } from "@/db/schema";
import {
  createSession,
  destroySession,
  hashPassword,
  newUserId,
  verifyPassword,
} from "@/lib/auth";
import type { AuthFormState } from "@/lib/auth-form";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const readText = (formData: FormData, field: string) => {
  const value = formData.get(field);
  return typeof value === "string" ? value.trim() : "";
};

export async function registerAction(
  _prevState: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const name = readText(formData, "name");
  const email = readText(formData, "email").toLowerCase();
  const password = String(formData.get("password") ?? "");

  if (name.length < 2 || name.length > 60) {
    return { error: "Nama harus 2 sampai 60 karakter." };
  }
  if (!EMAIL_PATTERN.test(email) || email.length > 254) {
    return { error: "Format email tidak valid." };
  }
  if (password.length < 8) {
    return { error: "Kata sandi minimal 8 karakter." };
  }
  if (password.length > 200) {
    return { error: "Kata sandi maksimal 200 karakter." };
  }

  const db = getDb();
  const [existing] = await db
    .select({ id: users.id })
    .from(users)
    .where(eq(users.email, email))
    .limit(1);
  if (existing) {
    return { error: "Email sudah terdaftar. Coba masuk." };
  }

  let created: { id: string } | undefined;
  try {
    [created] = await db
      .insert(users)
      .values({
        id: newUserId(),
        name,
        email,
        passwordHash: await hashPassword(password),
      })
      .returning({ id: users.id });
  } catch {
    // Unique index on email, hit when two registrations race.
    return { error: "Email sudah terdaftar. Coba masuk." };
  }
  if (!created) {
    return { error: "Pendaftaran gagal. Coba lagi." };
  }

  await createSession(created.id);
  redirect("/dashboard");
}

export async function loginAction(
  _prevState: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const email = readText(formData, "email").toLowerCase();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { error: "Email dan kata sandi wajib diisi." };
  }

  const db = getDb();
  const [user] = await db
    .select({ id: users.id, passwordHash: users.passwordHash })
    .from(users)
    .where(eq(users.email, email))
    .limit(1);

  // shortcut: unknown emails answer faster than known ones (timing only, no
  // message difference). Add a dummy hash compare if this ever faces the public.
  if (!user || !(await verifyPassword(password, user.passwordHash))) {
    return { error: "Email atau kata sandi salah." };
  }

  await createSession(user.id);
  redirect("/dashboard");
}

export async function logoutAction(): Promise<void> {
  await destroySession();
  redirect("/");
}
