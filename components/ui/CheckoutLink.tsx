import { type ReactNode } from "react";

function getCheckoutHref(productId: string) {
  const params = new URLSearchParams({ productId });
  return `/api/checkout?${params.toString()}`;
}

export function CheckoutLink({
  productId,
  ariaLabel = "Get started with Vibe44",
  className,
  onClick,
  children,
}: {
  productId: string;
  ariaLabel?: string;
  className?: string;
  onClick?: () => void;
  children: ReactNode;
}) {
  return (
    <a
      href={getCheckoutHref(productId)}
      aria-label={ariaLabel}
      className={className}
      onClick={onClick}
    >
      {children}
    </a>
  );
}
