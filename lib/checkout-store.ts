/**
 * Completed Checkout Store
 *
 * Uses `globalThis` to share state across Next.js module contexts.
 * Without this, Turbopack creates separate module instances for API routes
 * and server components, causing in-memory Maps to be isolated.
 *
 * The webhook handler (verified by @creem_io/nextjs SDK) marks checkouts
 * as completed with product metadata, and the thank-you page checks
 * this shared store to display customized content.
 *
 * Entries auto-expire after 10 minutes to prevent unbounded growth.
 */

const GLOBAL_KEY = "__vibe44_completed_checkouts" as const;
const TTL_MS = 10 * 60 * 1000; // 10 minutes

/**
 * Product type classification for customizing post-purchase UX
 */
export type ProductType =
  | "consultation"
  | "source-code"
  | "source-code-onboarding";

/**
 * Metadata stored alongside each completed checkout
 */
export interface CheckoutMetadata {
  timestamp: number;
  productName: string;
  productType: ProductType;
  customerEmail?: string;
}

// Extend globalThis type
declare global {
  var __vibe44_completed_checkouts: Map<string, CheckoutMetadata> | undefined;
}

function getStore(): Map<string, CheckoutMetadata> {
  if (!globalThis[GLOBAL_KEY]) {
    globalThis[GLOBAL_KEY] = new Map<string, CheckoutMetadata>();
  }
  return globalThis[GLOBAL_KEY];
}

/**
 * Mark a checkout as completed with product metadata (called from webhook handler)
 */
export function markCheckoutCompleted(
  checkoutId: string,
  metadata: Omit<CheckoutMetadata, "timestamp">,
): void {
  const store = getStore();
  store.set(checkoutId, { ...metadata, timestamp: Date.now() });
  console.log(
    `[checkout-store] Stored ${checkoutId} (${metadata.productName} / ${metadata.productType}) — store size: ${store.size}`,
  );

  // Cleanup expired entries
  const now = Date.now();
  for (const [id, entry] of store) {
    if (now - entry.timestamp > TTL_MS) {
      store.delete(id);
    }
  }
}

/**
 * Check if a checkout has been verified as completed
 */
export function isCheckoutCompleted(checkoutId: string): boolean {
  const store = getStore();
  const entry = store.get(checkoutId);

  console.log(
    `[checkout-store] Checking ${checkoutId} — found: ${!!entry}, store size: ${store.size}, all keys: [${Array.from(store.keys()).join(", ")}]`,
  );

  if (!entry) return false;

  // Check if expired
  if (Date.now() - entry.timestamp > TTL_MS) {
    store.delete(checkoutId);
    return false;
  }

  return true;
}

/**
 * Retrieve checkout metadata for display on the thank-you page
 */
export function getCheckoutMetadata(
  checkoutId: string,
): CheckoutMetadata | null {
  const store = getStore();
  const entry = store.get(checkoutId);

  if (!entry) return null;

  // Check if expired
  if (Date.now() - entry.timestamp > TTL_MS) {
    store.delete(checkoutId);
    return null;
  }

  return entry;
}
