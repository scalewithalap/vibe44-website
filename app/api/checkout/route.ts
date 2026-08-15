import { Checkout } from "@creem_io/nextjs";

/**
 * Creem Checkout Route Handler
 *
 * Creates dynamic checkout sessions when the <CreemCheckout> component
 * redirects here. The adapter handles session creation and redirect
 * to the Creem-hosted payment page.
 *
 * @see https://docs.creem.io/code/sdks/nextjs#checkout
 */
export const GET = Checkout({
  apiKey: process.env.CREEM_API_KEY!,
  testMode: process.env.NODE_ENV !== "production",
  defaultSuccessUrl: "/thank-you",
});
