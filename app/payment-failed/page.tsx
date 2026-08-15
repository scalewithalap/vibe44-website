import { redirect } from "next/navigation";
import { PaymentFailedContent } from "./PaymentFailedContent";

export const dynamic = "force-dynamic";

/**
 * Payment Failed Page
 *
 * Only accessible when a checkout_id param is present (from Creem redirect).
 * If someone types the URL manually without params, they get redirected home.
 *
 * Note: Since the payment failed, no webhook fires, so we don't have
 * product metadata. The page shows helpful generic recovery guidance.
 */
export default async function PaymentFailedPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;

  // Must have at least a checkout_id to prove this came from Creem
  const checkoutId = Array.isArray(params.checkout_id)
    ? params.checkout_id[0]
    : params.checkout_id;

  if (!checkoutId) {
    redirect("/");
  }

  return <PaymentFailedContent />;
}
