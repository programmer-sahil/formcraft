import Link from "next/link";
import { Logo } from "@/components/logo";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--background)]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <Logo />
            <p className="text-sm leading-relaxed text-[var(--muted-foreground)]">
              Build high-converting forms, surveys, and workflows without friction.
            </p>
            <p className="text-xs text-[var(--muted-foreground)]">
              Phase 1 UI preview — all metrics & pricing shown are demo data.
            </p>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold text-[var(--foreground)]">Product</h3>
            <ul className="space-y-2 text-sm text-[var(--muted-foreground)]">
              <li><Link href="/#features" className="hover:text-[var(--foreground)]">Features</Link></li>
              <li><Link href="/#preview" className="hover:text-[var(--foreground)]">Preview</Link></li>
              <li><Link href="/#pricing" className="hover:text-[var(--foreground)]">Pricing</Link></li>
              <li><Link href="/dashboard" className="hover:text-[var(--foreground)]">Dashboard</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold text-[var(--foreground)]">Account</h3>
            <ul className="space-y-2 text-sm text-[var(--muted-foreground)]">
              <li><Link href="/login" className="hover:text-[var(--foreground)]">Log in</Link></li>
              <li><Link href="/register" className="hover:text-[var(--foreground)]">Create account</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold text-[var(--foreground)]">Roadmap</h3>
            <ul className="space-y-2 text-sm text-[var(--muted-foreground)]">
              <li>Phase 1: Frontend UI (Current)</li>
              <li>Phase 2: REST API (`/api`)</li>
              <li>Phase 3: Analytics (`/analysis`)</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-[var(--border)] pt-6 text-xs text-[var(--muted-foreground)] sm:flex-row sm:items-center">
          <p>&copy; 2026 FormCraft. Demo build.</p>
          <p>Accessible light &amp; dark themes saved locally.</p>
        </div>
      </div>
    </footer>
  );
}
