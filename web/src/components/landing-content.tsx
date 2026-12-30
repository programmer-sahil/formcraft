"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowRight,
  BarChart3,
  Check,
  GitBranch,
  Palette,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { DEMO_PRICING } from "@/lib/demo-data";
import { cn } from "@/lib/utils";

const FEATURES = [
  {
    icon: Zap,
    title: "Frictionless builder",
    description:
      "Compose multi-step forms with keyboard-first controls, instant preview, and responsive defaults.",
  },
  {
    icon: GitBranch,
    title: "Conditional logic",
    description:
      "Branch questions dynamically based on answers so respondents only see what matters.",
  },
  {
    icon: Palette,
    title: "Brand-ready themes",
    description:
      "Switch effortlessly between crisp light and focused dark palettes with full color token control.",
  },
  {
    icon: BarChart3,
    title: "Completion insights",
    description:
      "Spot drop-offs and measure conversion across every step. Live analytics arrive in Phase 3.",
  },
  {
    icon: ShieldCheck,
    title: "Accessible by default",
    description:
      "Semantic markup, clear focus rings, and screen-reader-friendly controls on every field.",
  },
  {
    icon: Sparkles,
    title: "Ready for API & AI",
    description:
      "Architected with dedicated `/api` and `/analysis` workspaces for seamless future expansion.",
  },
];

export function LandingContent() {
  const [annual, setAnnual] = React.useState(true);

  return (
    <main>
      {/* Hero */}
      <section
        className="relative overflow-hidden border-b border-[var(--border)]"
        style={{ backgroundImage: "var(--hero-gradient)" }}
      >
        <div
          className="pointer-events-none absolute inset-0 -z-10"
          style={{ backgroundImage: "var(--hero-glow)" }}
        />
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="mx-auto max-w-3xl text-center"
          >
            <Badge variant="default" className="mb-6">
              Phase 1 Demo — Frontend Preview
            </Badge>
            <h1 className="text-4xl font-semibold tracking-tight text-[var(--foreground)] sm:text-6xl sm:leading-[1.08]">
              Forms designed to get{" "}
              <span className="text-[var(--accent)]">thoughtful answers</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[var(--muted-foreground)] sm:text-lg">
              FormCraft gives product and growth teams a calm, fast workspace to
              craft onboarding flows, surveys, and lead capture forms that feel
              native to your brand.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/register"
                className={buttonVariants({ variant: "default", size: "lg" })}
              >
                Start building free
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/dashboard"
                className={buttonVariants({ variant: "outline", size: "lg" })}
              >
                Open demo dashboard
              </Link>
            </div>
          </motion.div>

          {/* Product Preview */}
          <motion.div
            id="preview"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: "easeOut" }}
            className="mx-auto mt-16 max-w-5xl scroll-mt-24"
          >
            <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow-preview)]">
              <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--surface-muted)] px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <span className="text-xs font-medium text-[var(--muted-foreground)]">
                  Product Onboarding Survey — Preview (Demo)
                </span>
                <Badge variant="success">Published</Badge>
              </div>

              <div className="grid gap-6 p-6 md:grid-cols-12 md:p-8">
                {/* Left: Builder steps */}
                <div className="space-y-3 md:col-span-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--muted-foreground)]">
                    Form steps
                  </p>
                  {[
                    { num: "01", label: "Welcome & Role", active: true },
                    { num: "02", label: "Team Size", active: false },
                    { num: "03", label: "Primary Goal", active: false },
                    { num: "04", label: "Work Email", active: false },
                  ].map((step) => (
                    <div
                      key={step.num}
                      className={cn(
                        "flex items-center gap-3 rounded-xl border px-3.5 py-2.5 text-sm transition-colors",
                        step.active
                          ? "border-[var(--accent)]/40 bg-[var(--accent-soft)] text-[var(--foreground)] font-medium"
                          : "border-[var(--border)] bg-[var(--surface-muted)]/50 text-[var(--muted-foreground)]"
                      )}
                    >
                      <span className="font-mono text-xs text-[var(--accent)]">
                        {step.num}
                      </span>
                      <span>{step.label}</span>
                    </div>
                  ))}
                </div>

                {/* Right: Live card preview */}
                <div className="flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--background)] p-6 md:col-span-8">
                  <div>
                    <div className="mb-4 flex items-center justify-between text-xs text-[var(--muted-foreground)]">
                      <span>Question 1 of 4</span>
                      <span className="font-medium text-[var(--accent)]">
                        78.4% avg. completion (Demo)
                      </span>
                    </div>
                    <h2 className="text-xl font-semibold tracking-tight text-[var(--foreground)]">
                      What best describes your role?
                    </h2>
                    <p className="mt-1.5 text-sm text-[var(--muted-foreground)]">
                      We tailor your templates based on your answer.
                    </p>

                    <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                      {[
                        "Product Manager",
                        "Founder / Executive",
                        "Design / Research",
                        "Growth & Marketing",
                      ].map((option, idx) => (
                        <div
                          key={option}
                          className={cn(
                            "flex items-center justify-between rounded-lg border px-3.5 py-2.5 text-sm",
                            idx === 0
                              ? "border-[var(--accent)] bg-[var(--accent-soft)] font-medium text-[var(--foreground)]"
                              : "border-[var(--border)] text-[var(--muted-foreground)]"
                          )}
                        >
                          <span>{option}</span>
                          {idx === 0 && (
                            <Check
                              className="h-4 w-4 text-[var(--accent)]"
                              aria-hidden="true"
                            />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[var(--border)] pt-4">
                    <span className="text-xs text-[var(--muted-foreground)]">
                      Press Enter to continue
                    </span>
                    <Button size="sm" type="button">
                      Continue
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="scroll-mt-20 border-b border-[var(--border)] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-semibold tracking-tight text-[var(--foreground)] sm:text-4xl">
              Everything you need to ship better forms
            </h2>
            <p className="mt-4 text-base text-[var(--muted-foreground)]">
              Engineered for clarity, accessibility, and speed across desktop and mobile.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                >
                  <Card className="h-full p-6 hover:-translate-y-0.5 hover:border-[var(--accent)]/40 hover:shadow-[var(--shadow-card-hover)]">
                    <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-base font-semibold text-[var(--foreground)]">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--muted-foreground)]">
                      {feature.description}
                    </p>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pricing Demo */}
      <section id="pricing" className="scroll-mt-20 border-b border-[var(--border)] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="neutral" className="mb-4">
              Pricing Demo — No Billing Active
            </Badge>
            <h2 className="text-3xl font-semibold tracking-tight text-[var(--foreground)] sm:text-4xl">
              Simple, transparent plans
            </h2>
            <p className="mt-4 text-base text-[var(--muted-foreground)]">
              Placeholder pricing tiers for Phase 1 demonstration.
            </p>

            <div className="mt-6 inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--surface-muted)] p-1">
              <button
                type="button"
                onClick={() => setAnnual(false)}
                className={cn(
                  "rounded-full px-4 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                  !annual
                    ? "bg-[var(--surface)] text-[var(--foreground)] shadow-sm"
                    : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                )}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setAnnual(true)}
                className={cn(
                  "rounded-full px-4 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                  annual
                    ? "bg-[var(--surface)] text-[var(--foreground)] shadow-sm"
                    : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                )}
              >
                Annual (Save ~20%)
              </button>
            </div>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {DEMO_PRICING.map((tier) => {
              const price = annual ? tier.priceAnnual : tier.priceMonthly;
              return (
                <Card
                  key={tier.name}
                  className={cn(
                    "flex flex-col justify-between p-7",
                    tier.highlighted &&
                      "border-[var(--accent)] ring-1 ring-[var(--accent)]/30 shadow-lg"
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold text-[var(--foreground)]">
                        {tier.name}
                      </h3>
                      {tier.highlighted && <Badge variant="default">Popular</Badge>}
                    </div>
                    <p className="mt-2 text-sm text-[var(--muted-foreground)]">
                      {tier.description}
                    </p>
                    <div className="mt-6 flex items-baseline gap-1">
                      <span className="text-4xl font-semibold tracking-tight text-[var(--foreground)]">
                        ${price}
                      </span>
                      <span className="text-sm text-[var(--muted-foreground)]">/mo</span>
                    </div>
                    <ul className="mt-6 space-y-3 text-sm text-[var(--foreground)]">
                      {tier.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href="/register"
                    className={cn(
                      buttonVariants({
                        variant: tier.highlighted ? "default" : "outline",
                        size: "md",
                      }),
                      "mt-8 w-full"
                    )}
                  >
                    {tier.cta}
                  </Link>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] px-6 py-14 shadow-[var(--shadow-preview)] sm:px-12" style={{ backgroundImage: "var(--hero-glow)" }}>
            <h2 className="text-3xl font-semibold tracking-tight text-[var(--foreground)] sm:text-4xl">
              Explore the FormCraft workspace
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-[var(--muted-foreground)]">
              Preview the dashboard, search demo forms, and test light and dark themes
              right in your browser.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/dashboard"
                className={buttonVariants({ variant: "default", size: "lg" })}
              >
                Launch dashboard demo
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/login"
                className={buttonVariants({ variant: "outline", size: "lg" })}
              >
                Sign in UI
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
