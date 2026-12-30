export type FormStatus = "published" | "draft" | "closed";

export interface DemoForm {
  id: string;
  title: string;
  description: string;
  status: FormStatus;
  responses: number;
  conversionRate: number;
  updatedAt: string;
  category: string;
}

export const DEMO_FORMS: DemoForm[] = [
  {
    id: "frm-101",
    title: "Product Onboarding Survey",
    description: "Collect goals, team size, and role during workspace signup.",
    status: "published",
    responses: 1284,
    conversionRate: 78.4,
    updatedAt: "2 hours ago",
    category: "Onboarding",
  },
  {
    id: "frm-102",
    title: "Enterprise Demo Request",
    description: "Qualify inbound enterprise leads with conditional routing.",
    status: "published",
    responses: 412,
    conversionRate: 64.1,
    updatedAt: "5 hours ago",
    category: "Sales",
  },
  {
    id: "frm-103",
    title: "Quarterly Customer NPS",
    description: "Track promoter score and open-ended product feedback.",
    status: "published",
    responses: 896,
    conversionRate: 82.0,
    updatedAt: "1 day ago",
    category: "Feedback",
  },
  {
    id: "frm-104",
    title: "Design Partner Application",
    description: "Screen beta candidates for the upcoming workflow builder.",
    status: "draft",
    responses: 0,
    conversionRate: 0,
    updatedAt: "3 days ago",
    category: "Research",
  },
  {
    id: "frm-105",
    title: "Annual Summit Registration",
    description: "Event RSVP, dietary preferences, and workshop selection.",
    status: "closed",
    responses: 635,
    conversionRate: 71.5,
    updatedAt: "2 weeks ago",
    category: "Events",
  },
  {
    id: "frm-106",
    title: "Bug Report & Triage",
    description: "Structured issue intake with severity and browser metadata.",
    status: "published",
    responses: 248,
    conversionRate: 69.2,
    updatedAt: "4 days ago",
    category: "Support",
  },
];

export interface PricingTier {
  name: string;
  priceMonthly: number;
  priceAnnual: number;
  description: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
}

export const DEMO_PRICING: PricingTier[] = [
  {
    name: "Starter",
    priceMonthly: 0,
    priceAnnual: 0,
    description: "For individuals exploring conversational forms.",
    features: [
      "Up to 3 active forms",
      "250 responses / month",
      "Basic conditional logic",
      "Standard themes",
    ],
    cta: "Start free",
  },
  {
    name: "Pro",
    priceMonthly: 29,
    priceAnnual: 24,
    description: "For growing teams building high-converting workflows.",
    features: [
      "Unlimited active forms",
      "10,000 responses / month",
      "Custom branding & domains",
      "Webhooks & CSV exports",
      "Drop-off analytics (Demo)",
    ],
    cta: "Try Pro demo",
    highlighted: true,
  },
  {
    name: "Enterprise",
    priceMonthly: 99,
    priceAnnual: 79,
    description: "For organizations needing security, SSO, and scale.",
    features: [
      "Unlimited responses",
      "SAML SSO & audit logs",
      "Role-based permissions",
      "Dedicated support SLA",
    ],
    cta: "Contact sales",
  },
];
