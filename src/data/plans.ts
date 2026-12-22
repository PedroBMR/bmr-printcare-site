export interface Plan {
  printers: string;
  price: string;
  /** Checkout link. While any plan has none, the page says that sales are not open. */
  buyUrl: string;
}

/** One payment, in US dollars. The limits have to match `--printers` in the app's issue-license.mjs. */
export const plans: Plan[] = [
  { printers: 'Up to 10 printers', price: 'US$ 39', buyUrl: '' },
  { printers: 'Up to 30 printers', price: 'US$ 99', buyUrl: '' },
  { printers: 'Any number of printers', price: 'US$ 199', buyUrl: '' },
];

export const isOnSale = plans.every((plan) => plan.buyUrl !== '');
