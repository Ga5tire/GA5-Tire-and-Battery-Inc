"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/cn";
import { OPEN_CART_KEY, openTireCart, readTireCartCount } from "@/lib/tireCart";

function CartIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M6 6h15l-1.5 9h-12z" />
      <path d="M6 6 5 3H2" />
      <circle cx="9" cy="20" r="1" fill="currentColor" stroke="none" />
      <circle cx="18" cy="20" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function TireCartButton({
  className,
  dock = false,
  fullWidth = false,
  iconOnly = false,
  tone = "default",
}: {
  className?: string;
  dock?: boolean;
  fullWidth?: boolean;
  iconOnly?: boolean;
  tone?: "default" | "navy";
}) {
  const router = useRouter();
  const [count, setCount] = useState(0);

  useEffect(() => {
    const update = () => { if (!document.hidden) setCount(readTireCartCount()); };
    update();
    const id = window.setInterval(update, 750);
    return () => window.clearInterval(id);
  }, []);

  return (
    <button
      type="button"
      aria-label={iconOnly ? `Cart, ${count} items` : undefined}
      className={cn(
        "inline-flex min-h-11 items-center justify-center rounded-lg font-bold",
        !dock && "gap-2 text-sm",
        dock ? "bg-transparent" : tone === "navy"
          ? "border border-transparent bg-primary px-4 text-white hover:bg-primary/90"
          : iconOnly
            ? "bg-transparent text-accent hover:bg-transparent"
            : "border border-primary/20 bg-white text-primary hover:bg-surface-muted",
        dock ? "relative" : iconOnly ? "relative h-11 w-11 px-0" : "px-4",
        fullWidth && "min-h-11 flex-1",
        dock && "h-14 w-full flex-col gap-1 text-xs text-primary",
        className,
      )}
      onClick={() => {
        if (openTireCart()) return;
        sessionStorage.setItem(OPEN_CART_KEY, "1");
        router.push("/shop/tires#tire-search");
      }}
    >
      {iconOnly ? <CartIcon /> : "Cart"}
      {dock && "Cart"}
      <span
        className={cn(
          "inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1.5 text-xs font-bold text-white",
          iconOnly && !dock && "absolute -right-1 -top-1",
          dock && "absolute right-auto left-[55%] top-0",
        )}
      >
        {count}
      </span>
    </button>
  );
}
