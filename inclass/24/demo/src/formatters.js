// src/formatters.js
export function formatCurrency(amount, locale = 'en-CA', currency = 'CAD') {
    return new Intl.NumberFormat(locale, {
        style: 'currency',
        currency,
    }).format(amount);
}

export function pluralizeItem(count) {
  return count === 1 ? '1 item' : `${count} items`;
}

