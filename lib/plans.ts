// Pricing plans shown on /pricing.
//
// `envKey` is the name of the environment variable that holds the Stripe
// Price ID for this plan (create the product in your Stripe dashboard,
// then set the matching env var, e.g. STRIPE_PRICE_PREMIUM_MONTHLY).
// `mode` maps to Stripe Checkout's `mode` parameter.

export type BillingMode = "subscription" | "payment";

export interface Plan {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  badge?: string;
  /** null for the free plan (no checkout) */
  checkout: null | {
    envKey: string;
    mode: BillingMode;
    cta: string;
  };
}

export const plans: Plan[] = [
  {
    id: "free",
    name: "Free",
    price: "$0",
    period: "forever",
    description:
      "Start learning with our free, open curriculum and community resources.",
    features: [
      "All free lessons & documentation",
      "Fundamental Linux learning path",
      "Public downloadable resources",
      "YouTube tutorials",
      "Community access",
    ],
    checkout: null,
  },
  {
    id: "premium-monthly",
    name: "Premium Monthly",
    price: "$19",
    period: "per month",
    description:
      "Everything in Free, plus premium courses, advanced material and downloads.",
    features: [
      "All free content",
      "Premium courses & advanced paths",
      "Downloadable cheat sheets & templates",
      "Project walkthroughs & solutions",
      "Interview preparation",
      "Cancel anytime",
    ],
    highlighted: true,
    badge: "Most Popular",
    checkout: {
      envKey: "STRIPE_PRICE_PREMIUM_MONTHLY",
      mode: "subscription",
      cta: "Start Premium",
    },
  },
  {
    id: "premium-yearly",
    name: "Premium Annual",
    price: "$190",
    period: "per year",
    description:
      "Premium for the whole year — two months free compared to monthly billing.",
    features: [
      "Everything in Premium Monthly",
      "Save ~17% vs monthly",
      "Priority email support",
      "Early access to new courses",
    ],
    checkout: {
      envKey: "STRIPE_PRICE_PREMIUM_YEARLY",
      mode: "subscription",
      cta: "Start Annual",
    },
  },
  {
    id: "lifetime",
    name: "Lifetime",
    price: "$499",
    period: "one time",
    description:
      "Pay once, keep Premium forever, including all future courses.",
    features: [
      "Everything in Premium Annual",
      "One-time payment, no renewals",
      "All future courses included",
      "Founding-member badge",
    ],
    checkout: {
      envKey: "STRIPE_PRICE_LIFETIME",
      mode: "payment",
      cta: "Get Lifetime",
    },
  },
];
