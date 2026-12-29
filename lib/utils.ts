export { cn } from "cn"
export const formatCurrency = (amount: number, currency = 'USD', locale = 'en-US') => {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
  }).format(amount);
};

export const urlFormatter = (url:string) => {
    console.log(`https://firebasestorage.googleapis.com/v0/b/property-search-d3738.firebasestorage.app/o/${encodeURIComponent(url)}?alt=media`);
    return `https://firebasestorage.googleapis.com/v0/b/property-search-d3738.firebasestorage.app/o/${encodeURIComponent(url)}?alt=media`;
}
