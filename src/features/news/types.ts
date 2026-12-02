export type NewsCard = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  coverUrl: string | null;
  dateLabel: string;
  categoryName: string | null;
  readTimeMinutes: number;
};

export type NewsListViewProps = {
  title: string;
  subtitle: string;
  empty: string;
  loading: string;
  readMore: string;
  posts: NewsCard[];
  isLoading: boolean;
  onOpenPost: (slug: string) => void;
};

export type NewsDetailViewProps = {
  loading: string;
  notFoundTitle: string;
  notFoundBody: string;
  backToList: string;
  isLoading: boolean;
  notFound: boolean;
  title: string;
  excerpt: string;
  dateLabel: string;
  categoryName: string | null;
  readTimeLabel: string;
  coverUrl: string | null;
  bodyHtml: string;
  onBack: () => void;
};
