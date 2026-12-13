// All backend amounts are stored and returned in USD (the base currency).
export const CURRENCIES = ['USD', 'EUR', 'GBP', 'INR'];

export const CURRENCY_RATES = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.79,
  INR: 83.00,
};

export const CURRENCY_SYMBOLS = {
  USD: '$',
  EUR: '€',
  GBP: '£',
  INR: '₹',
};

// Converts a base USD amount into the target display currency and formats it with 2 decimals.
export function formatMoney(amountInUsd, currency = 'USD') {
  const safeCurrency = CURRENCIES.includes(currency) ? currency : 'USD';
  const converted = Number(amountInUsd || 0) * CURRENCY_RATES[safeCurrency];
  return (
    CURRENCY_SYMBOLS[safeCurrency] +
    converted.toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  );
}
