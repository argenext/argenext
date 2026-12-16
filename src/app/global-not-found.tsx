import type { Metadata } from "next";
import Link from "next/link";
import { RootShell } from "@/components/RootShell";
import { siteMetadata } from "@/lib/site-metadata";

export const metadata: Metadata = {
  ...siteMetadata,
  title: "404 — ArgeNext",
};

export default function GlobalNotFound() {
  return (
    <RootShell lang="tr">
      <main className="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center gap-4 px-6 text-center">
        <h1 className="text-3xl font-semibold">404</h1>
        <p className="text-zinc-400">Sayfa bulunamadı.</p>
        <Link href="/" className="inline-block py-1.5 underline">
          Ana sayfa
        </Link>
      </main>
    </RootShell>
  );
}
