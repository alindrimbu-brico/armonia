// Buy links — fill in as platforms go live. Empty links hide their button.
export const BUY_LINKS = {
  amazon_ro: '',
  amazon_com: '',
  etsy: '',
  gumroad: '',
  site: '',
} as const;

export type BuyKey = keyof typeof BUY_LINKS;

export const BUY_META: Record<BuyKey, { label: string; ro: string; en: string }> = {
  amazon_ro: { label: 'Amazon', ro: 'Amazon (RO)', en: 'Amazon (RO)' },
  amazon_com: { label: 'Amazon', ro: 'Amazon (.com)', en: 'Amazon (.com)' },
  etsy: { label: 'Etsy', ro: 'Etsy', en: 'Etsy' },
  gumroad: { label: 'Gumroad', ro: 'Gumroad (ebook)', en: 'Gumroad (ebook)' },
  site: { label: 'Site', ro: 'Comandă direct', en: 'Order directly' },
};
