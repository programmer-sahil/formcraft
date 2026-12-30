"use client";

import * as React from "react";
import Link from "next/link";
import {
  BarChart3,
  FileText,
  FolderOpen,
  LayoutGrid,
  Menu,
  Plus,
  Search,
  Settings,
  Users,
  X,
} from "lucide-react";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { DEMO_FORMS, type FormStatus } from "@/lib/demo-data";
import { cn } from "@/lib/utils";

const SIDEBAR_ITEMS = [
  { id: "forms", label: "Forms", icon: FileText },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "responses", label: "Responses", icon: Users },
  { id: "settings", label: "Settings", icon: Settings },
] as const;

type SidebarSection = (typeof SIDEBAR_ITEMS)[number]["id"];

const STATUS_BADGE: Record<FormStatus, "success" | "warning" | "neutral"> = {
  published: "success",
  draft: "warning",
  closed: "neutral",
};

export default function DashboardPage() {
  const [activeSection, setActiveSection] = React.useState<SidebarSection>("forms");
  const [mobileNavOpen, setMobileNavOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState<"all" | FormStatus>("all");

  const filteredForms = React.useMemo(() => {
    return DEMO_FORMS.filter((form) => {
      const matchesStatus = statusFilter === "all" || form.status === statusFilter;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        form.title.toLowerCase().includes(q) ||
        form.description.toLowerCase().includes(q) ||
        form.category.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [query, statusFilter]);

  const totalResponses = DEMO_FORMS.reduce((sum, f) => sum + f.responses, 0);

  return (
    <div className="flex min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-[var(--border)] bg-[var(--surface)] lg:flex">
        <div className="flex h-16 items-center justify-between border-b border-[var(--border)] px-5">
          <Logo />
          <Badge variant="default">Demo</Badge>
        </div>

        <nav aria-label="Dashboard navigation" className="flex-1 space-y-1 p-3">
          {SIDEBAR_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveSection(item.id)}
                className={cn(
                  "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors cursor-pointer",
                  active
                    ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                    : "text-[var(--muted-foreground)] hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)]"
                )}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="border-t border-[var(--border)] p-4">
          <div className="rounded-xl bg-[var(--surface-muted)] p-3.5 text-xs">
            <p className="font-semibold text-[var(--foreground)]">Demo Workspace</p>
            <p className="mt-1 text-[var(--muted-foreground)]">
              Sample data only. Backend API arrives in Phase 2.
            </p>
            <Link
              href="/"
              className="mt-2.5 inline-block font-medium text-[var(--accent)] hover:underline"
            >
              Back to landing
            </Link>
          </div>
        </div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setMobileNavOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 flex w-64 flex-col bg-[var(--surface)] shadow-xl">
            <div className="flex h-16 items-center justify-between border-b border-[var(--border)] px-4">
              <Logo />
              <button
                type="button"
                onClick={() => setMobileNavOpen(false)}
                aria-label="Close navigation"
                className={buttonVariants({ variant: "ghost", size: "icon" })}
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <nav aria-label="Mobile dashboard navigation" className="flex-1 space-y-1 p-3">
              {SIDEBAR_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveSection(item.id);
                      setMobileNavOpen(false);
                    }}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors cursor-pointer",
                      active
                        ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                        : "text-[var(--muted-foreground)] hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)]"
                    )}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-[var(--border)] bg-[var(--background)]/90 px-4 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              aria-label="Open navigation"
              className={cn(buttonVariants({ variant: "outline", size: "icon" }), "lg:hidden")}
            >
              <Menu className="h-4 w-4" />
            </button>
            <div>
              <h1 className="text-lg font-semibold tracking-tight capitalize">
                {activeSection}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <ThemeToggle />
            <Link
              href="/login"
              className={buttonVariants({ variant: "outline", size: "sm" })}
            >
              Account
            </Link>
            <Button
              type="button"
              size="sm"
              onClick={() => setActiveSection("forms")}
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">New form</span>
            </Button>
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
          {activeSection === "forms" ? (
            <>
              {/* Stats Row */}
              <div className="mb-8 grid gap-4 sm:grid-cols-3">
                {[
                  { label: "Total forms (Demo)", value: String(DEMO_FORMS.length) },
                  {
                    label: "Total responses (Demo)",
                    value: totalResponses.toLocaleString(),
                  },
                  { label: "Avg. completion (Demo)", value: "73.0%" },
                ].map((stat) => (
                  <Card key={stat.label} className="p-5">
                    <p className="text-xs font-medium text-[var(--muted-foreground)]">
                      {stat.label}
                    </p>
                    <p className="mt-2 text-2xl font-semibold tracking-tight">
                      {stat.value}
                    </p>
                  </Card>
                ))}
              </div>

              {/* Search & Filter */}
              <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="relative w-full sm:max-w-sm">
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted-foreground)]"
                    aria-hidden="true"
                  />
                  <Input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search demo forms..."
                    aria-label="Search forms"
                    className="pl-9"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {(["all", "published", "draft", "closed"] as const).map((status) => (
                    <button
                      key={status}
                      type="button"
                      onClick={() => setStatusFilter(status)}
                      className={cn(
                        "rounded-full border px-3 py-1.5 text-xs font-medium capitalize transition-colors cursor-pointer",
                        statusFilter === status
                          ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                          : "border-[var(--border)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                      )}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>

              {/* Form Cards Grid or Empty State */}
              {filteredForms.length > 0 ? (
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredForms.map((form) => (
                    <Card
                      key={form.id}
                      className="flex flex-col justify-between p-5 hover:-translate-y-0.5 hover:border-[var(--accent)]/40 hover:shadow-[var(--shadow-card-hover)]"
                    >
                      <div>
                        <div className="mb-3 flex items-center justify-between gap-2">
                          <Badge variant={STATUS_BADGE[form.status]} className="capitalize">
                            {form.status}
                          </Badge>
                          <span className="text-xs text-[var(--muted-foreground)]">
                            {form.category}
                          </span>
                        </div>
                        <h2 className="text-base font-semibold tracking-tight">
                          {form.title}
                        </h2>
                        <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted-foreground)]">
                          {form.description}
                        </p>
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t border-[var(--border)] pt-4 text-xs text-[var(--muted-foreground)]">
                        <span>
                          <strong className="font-semibold text-[var(--foreground)]">
                            {form.responses.toLocaleString()}
                          </strong>{" "}
                          responses
                        </span>
                        <span>Updated {form.updatedAt}</span>
                      </div>
                    </Card>
                  ))}
                </div>
              ) : (
                <Card className="flex flex-col items-center justify-center px-6 py-16 text-center">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--surface-muted)] text-[var(--muted-foreground)]">
                    <FolderOpen className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h2 className="text-base font-semibold">No forms match your search</h2>
                  <p className="mt-1.5 max-w-sm text-sm text-[var(--muted-foreground)]">
                    Try adjusting your search query or status filter to view the demo forms.
                  </p>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="mt-5"
                    onClick={() => {
                      setQuery("");
                      setStatusFilter("all");
                    }}
                  >
                    Clear filters
                  </Button>
                </Card>
              )}
            </>
          ) : (
            <Card className="flex flex-col items-center justify-center px-6 py-20 text-center">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                <LayoutGrid className="h-6 w-6" aria-hidden="true" />
              </div>
              <Badge variant="neutral" className="mb-3">
                Placeholder — Coming in Phase 2/3
              </Badge>
              <h2 className="text-lg font-semibold capitalize">
                {activeSection} workspace
              </h2>
              <p className="mt-2 max-w-md text-sm text-[var(--muted-foreground)]">
                This section is reserved for future API and analytics integration. Return
                to Forms to explore the Phase 1 demo cards.
              </p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="mt-6"
                onClick={() => setActiveSection("forms")}
              >
                Back to Forms
              </Button>
            </Card>
          )}
        </main>
      </div>
    </div>
  );
}
