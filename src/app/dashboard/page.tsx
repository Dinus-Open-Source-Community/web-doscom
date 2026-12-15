import type { Metadata } from "next";
import { DashboardShell } from "@/components/dashboard";
import { requireUser } from "@/lib/auth";
import "@/styles/dashboard.css";

// Reads the session cookie on every request, so it cannot prerender.
export const instant = false;

export const metadata: Metadata = {
  title: "Dashboard | DOSCOM",
  description: "Dashboard anggota DOSCOM.",
};

const memberSinceFormatter = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "long",
  timeZone: "Asia/Jakarta",
});

export default async function DashboardPage() {
  const user = await requireUser();

  return (
    <DashboardShell
      user={{
        name: user.name,
        email: user.email,
        memberSince: memberSinceFormatter.format(user.createdAt),
      }}
    />
  );
}
