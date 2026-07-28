import type { RootState } from '../../app/store';
import { calculateCartPricing } from './cartPricing';

export const selectCartItems = (state: RootState) => state.cart.items;

export const selectCartItemCount = (state: RootState) =>
  state.cart.items.reduce((total, item) => total + item.quantity, 0);

export const selectCartPricing = (state: RootState) =>
  calculateCartPricing(state.cart.items);

export const selectCartSubtotalInCents = (state: RootState) =>
  selectCartPricing(state).subtotalInCents;

export const selectCartVatInCents = (state: RootState) =>
  selectCartPricing(state).vatInCents;

export const selectCartTotalInCents = (state: RootState) =>
  selectCartPricing(state).amountInCents;

export const selectCartCurrency = (state: RootState) =>
  state.cart.items[0]?.product.currency ?? 'COP';

export const selectHasCartItems = (state: RootState) =>
  state.cart.items.length > 0;
