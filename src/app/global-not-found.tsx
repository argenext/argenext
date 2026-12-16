import type { Metadata } from "next";
import { RootShell } from "@/components/RootShell";
import s from "@/components/site.module.css";

export const metadata: Metadata = { title: "Page not found | Argenext", robots: { index: false } };

export default function GlobalNotFound() {
  return (
    <RootShell lang="en">
      <main className={s.missing}>
        <h1>Page not found</h1>
        <p>The address may have changed. <span lang="tr">Aradığınız sayfa bulunamadı.</span></p>
        {/* Plain links: this page has its own root layout. */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <p><a href="/">Home page</a><a href="/tr" lang="tr">Ana sayfa</a></p>
      </main>
    </RootShell>
  );
}
