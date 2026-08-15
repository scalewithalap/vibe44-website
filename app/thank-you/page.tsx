import { redirect } from "next/navigation";
import { ThankYouContent } from "./ThankYouContent";
import { isCheckoutCompleted, getCheckoutMetadata } from "@/lib/checkout-store";

export const dynamic = "force-dynamic";

/**
 * Thank You Page — Protected by webhook-verified checkout store
 *
 * The Creem webhook handler (already authenticated by @creem_io/nextjs SDK)
 * stores completed checkout IDs with product metadata in memory.
 * This page retrieves the metadata to show product-specific content.
 *
 * This is more reliable than HMAC signature verification because:
 * - The webhook SDK already handles signature verification
 * - We don't need to reverse-engineer Creem's redirect signing key
 * - A checkout_id can only appear in the store after a real webhook fires
 */
export default async function ThankYouPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;

  // Extract checkout_id
  const checkoutId = Array.isArray(params.checkout_id)
    ? params.checkout_id[0]
    : params.checkout_id;

  if (!checkoutId) {
    // No checkout_id = someone typed the URL manually
    redirect("/");
  }

  // Check if this checkout was verified by our webhook handler
  if (!isCheckoutCompleted(checkoutId)) {
    console.error(
      `[thank-you] Checkout ${checkoutId} not found in verified store`,
    );
    redirect("/");
  }

  // Retrieve product metadata for personalized content
  const metadata = getCheckoutMetadata(checkoutId);

  console.log(`[thank-you] ✓ Showing thank-you page for checkout ${checkoutId} (${metadata?.productType ?? "unknown"})`);

  return (
    <ThankYouContent
      productName={metadata?.productName}
      productType={metadata?.productType}
      customerEmail={metadata?.customerEmail}
    />
  );
}
