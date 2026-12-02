export type FaqItem = {
  id: string;
  question: string;
  answer: string[];
};

export type FaqCategory = {
  id: string;
  label: string;
  items: FaqItem[];
};

export type FaqViewProps = {
  title: string;
  body: string;
  allLabel: string;
  openLabel: string;
  closeLabel: string;
  contactTitle: string;
  contactBody: string;
  contactCta: string;
  categories: FaqCategory[];
  activeCategoryId: string;
  openItemId: string | null;
  visibleItems: FaqItem[];
  whatsappHref: string;
  onSelectCategory: (categoryId: string) => void;
  onToggleItem: (itemId: string) => void;
  onContactClick: () => void;
};
