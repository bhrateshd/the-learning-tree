import { plans } from "@/lib/plans";

// Creates a Stripe Checkout Session and returns its hosted URL.
//
// Requires the STRIPE_SECRET_KEY environment variable. The Stripe Price ID
// for each plan is read from the env key listed in lib/plans.ts
// (e.g. STRIPE_PRICE_PREMIUM_MONTHLY). Set NEXT_PUBLIC_SITE_URL to your
// deployed origin (e.g. https://your-site.vercel.app) in production.
//
// No Stripe SDK is used; we call Stripe's REST API directly so the project
// has zero extra dependencies. Stripe API version is pinned below.

const STRIPE_API_VERSION = "2024-06-20";
const paidEnrollmentOpen = false;

export async function POST(request: Request) {
  if (!paidEnrollmentOpen) {
    return Response.json(
      { error: "All courses are currently free. Paid enrollment is closed." },
      { status: 403 },
    );
  }

  const secretKey = process.env.STRIPE_SECRET_KEY;

  let planId = "";
  try {
    const body = (await request.json()) as { planId?: string };
    planId = body.planId ?? "";
  } catch {
    return Response.json(
      { error: "Invalid request body." },
      { status: 400 },
    );
  }

  const plan = plans.find((p) => p.id === planId && p.checkout);

  if (!plan || !plan.checkout) {
    return Response.json(
      { error: `Unknown or non-purchasable plan: ${planId}` },
      { status: 400 },
    );
  }

  if (!secretKey) {
    return Response.json(
      {
        error:
          "Payments are not configured yet. Set STRIPE_SECRET_KEY in your environment.",
        code: "STRIPE_NOT_CONFIGURED",
      },
      { status: 501 },
    );
  }

  const priceId = process.env[plan.checkout.envKey];

  if (!priceId) {
    return Response.json(
      {
        error: `Missing Stripe Price ID. Set ${plan.checkout.envKey} in your environment.`,
        code: "STRIPE_PRICE_NOT_CONFIGURED",
      },
      { status: 501 },
    );
  }

  // Determine the public origin for success/cancel redirects.
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ??
    request.headers.get("origin") ??
    (() => {
      const host = request.headers.get("host");
      const proto = request.headers.get("x-forwarded-proto") ?? "https";
      return host ? `${proto}://${host}` : "http://localhost:3000";
    })();

  const params = new URLSearchParams();
  params.set("mode", plan.checkout.mode);
  params.set("line_items[0][price]", priceId);
  params.set("line_items[0][quantity]", "1");
  params.set(
    "success_url",
    `${siteUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
  );
  params.set("cancel_url", `${siteUrl}/checkout/cancel`);
  params.set("allow_promotion_codes", "true");
  params.set("billing_address_collection", "auto");

  if (plan.checkout.mode === "payment") {
    params.set("customer_creation", "always");
  }

  // Pass through a signed-in user's email when available for a smoother checkout.
  const authHeader = request.headers.get("x-user-email");
  if (authHeader) {
    params.set("customer_email", authHeader);
  }

  let stripeResponse: Response;
  try {
    stripeResponse = await fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${secretKey}`,
        "Content-Type": "application/x-www-form-urlencoded",
        "Stripe-Version": STRIPE_API_VERSION,
      },
      body: params.toString(),
    });
  } catch {
    return Response.json(
      { error: "Could not reach Stripe. Please try again." },
      { status: 502 },
    );
  }

  const session = (await stripeResponse.json()) as {
    url?: string;
    error?: { message?: string };
  };

  if (!stripeResponse.ok || !session.url) {
    return Response.json(
      {
        error:
          session.error?.message ??
          "Stripe could not create a checkout session.",
      },
      { status: 502 },
    );
  }

  return Response.json({ url: session.url });
}
