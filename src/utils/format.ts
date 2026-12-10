const priceFormatter = new Intl.NumberFormat('en-US');

export const formatPrice = (amount: number) => `NT$ ${priceFormatter.format(amount)}`;
