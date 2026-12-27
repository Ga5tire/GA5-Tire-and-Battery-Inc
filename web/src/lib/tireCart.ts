import { tireWidgetContainerId } from "@/content/tireweb";

export const OPEN_CART_KEY = "ga5-open-cart";

type TireFlowCart = {
  retailerId?: string | number;
  getCookie?: (name: string) => string;
  restoreCart?: () => void;
  loadCart?: (items: unknown) => void;
};

function tireFlow(): TireFlowCart | null {
  if (typeof window === "undefined") return null;
  const flow = (window as Window & { TireFlow?: TireFlowCart }).TireFlow;
  return flow ?? null;
}

export function readTireCartCount(): number {
  if (typeof document === "undefined") return 0;
  // Before billing TireWeb can show a full cart without a cartModel cookie.
  const widget = document.getElementById(tireWidgetContainerId);
  const quantities = widget?.querySelectorAll<HTMLSelectElement>('.cart__item-details select[id^="quantity-"]');
  if (quantities?.length) {
    return Array.from(quantities).reduce((sum, field) => sum + (Number(field.value) || 0), 0);
  }
  const match = document.cookie.match(/(?:^|; )cartModel=([^;]*)/);
  if (!match) return 0;
  try {
    const data = JSON.parse(decodeURIComponent(match[1])) as { tireIds?: { quantity?: number }[] };
    return Array.isArray(data.tireIds) ? data.tireIds.reduce((sum, item) => sum + (Number(item.quantity) || 1), 0) : 0;
  } catch {
    return 0;
  }
}

/** Opens the TireWeb cart inside the search widget. Returns false if the widget is not on this page yet. */
export function openTireCart(): boolean {
  const flow = tireFlow();
  const container = document.getElementById(tireWidgetContainerId);
  if (!flow || !container || container.childElementCount === 0) return false;

  container.scrollIntoView({ behavior: "auto", block: "start" });

  // Avoid replacing a visible cart with a new, empty cart.
  if (container.querySelector('#TireFlow__CTA_ToBilling, .cart__item-details select[id^="quantity-"]')) return true;

  const saved = flow.getCookie?.("cartModel");
  if (saved && flow.restoreCart) {
    flow.restoreCart();
    return true;
  }

  if (!flow.loadCart) return false;
  flow.loadCart({
    retailerId: Number(flow.retailerId || 0),
    items: {
      tireItems: [],
      serviceOptionItems: [],
      servicePackageItems: [],
      promotionItems: [],
      feeItems: [],
    },
  });
  return true;
}
