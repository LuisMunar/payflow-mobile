import type { CartItem } from './cartSlice';

export const VAT_RATE_IN_BASIS_POINTS = 1900;
const BASIS_POINTS_DIVISOR = 10_000;

export type CartPricing = {
  subtotalInCents: number;
  vatInCents: number;
  amountInCents: number;
};

export function calculateCartPricing(items: CartItem[]): CartPricing {
  return items.reduce<CartPricing>(
    (pricing, item) => {
      const subtotalInCents = item.product.priceInCents * item.quantity;
      const vatInCents = Math.round(
        (subtotalInCents * VAT_RATE_IN_BASIS_POINTS) / BASIS_POINTS_DIVISOR,
      );

      return {
        subtotalInCents: pricing.subtotalInCents + subtotalInCents,
        vatInCents: pricing.vatInCents + vatInCents,
        amountInCents:
          pricing.amountInCents + subtotalInCents + vatInCents,
      };
    },
    { subtotalInCents: 0, vatInCents: 0, amountInCents: 0 },
  );
}
