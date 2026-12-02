export type TrustItem = {
  id: string;
  title: string;
  description: string;
  icon: "delivery" | "consult" | "support";
};

export type CategoryItem = {
  id: string;
  name: string;
  label: string;
  tone: "diesel" | "cleaner" | "octane";
  imageSrc?: string;
  functions: string[];
  effects: string[];
};

export type FeaturedProduct = {
  id: string;
  name: string;
  price: number;
  compareAt: number;
  tone: "diesel" | "cleaner" | "octane" | "forest";
  blurb: string;
  imageSrc: string;
};

export type InsightItem = {
  id: string;
  title: string;
  excerpt: string;
  author: string;
  dateLabel: string;
  imageSrc: string;
  tone: "forest" | "slate" | "gold";
  /** When set, home insight opens `/news/:slug` instead of `/news`. */
  slug?: string;
};

export type ClientLogo = {
  id: string;
  name: string;
  logoSrc: string;
};

export type GalleryItem = {
  id: string;
  label: string;
  imageSrc: string;
  thumbSrc: string;
  tone: "forest" | "slate" | "gold" | "diesel";
};

export type MissionValue = {
  id: string;
  label: string;
};

export type HomeViewProps = {
  hero: {
    kicker: string;
    headline: string;
    support: string;
    primaryCta: string;
    secondaryCta: string;
    aria: string;
    mediaLabel: string;
    proofSupply: string;
    proofConsult: string;
    proofSla: string;
    carouselLabel: string;
    products: {
      id: string;
      src: string;
      alt: string;
    }[];
  };
  trustItems: TrustItem[];
  trustWaCta: string;
  categories: CategoryItem[];
  categoriesSection: {
    title: string;
    subtitleDesktop: string;
    subtitleMobile: string;
  };
  labels: {
    functions: string;
    effects: string;
    addToCart: string;
    operations: string;
    membershipMedia: string;
  };
  aditrax: {
    title: string;
    logoSrc: string;
    storeBadgeSrc: string;
    storeUrl: string;
    eyebrow: string;
    subtitle: string;
    description: string;
    cta: string;
    carouselLabel: string;
    slides: {
      id: string;
      src: string;
      alt: string;
    }[];
    features: {
      id: string;
      title: string;
      body: string;
    }[];
  };
  clients: ClientLogo[];
  clientsTitle: string;
  gallery: GalleryItem[];
  galleryAria: string;
  activeGalleryId: string;
  onSelectGallery: (id: string) => void;
  mission: {
    title: string;
    body: string;
    values: MissionValue[];
    cta: string;
  };
  featuredProducts: FeaturedProduct[];
  featuredSection: {
    title: string;
    subtitleDesktop: string;
    subtitleMobile: string;
  };
  insights: InsightItem[];
  insightsSection: {
    title: string;
    subtitleDesktop: string;
    subtitleMobile: string;
  };
  membership: {
    title: string;
    body: string;
    cta: string;
  };
  whatsappHref: string;
  onQuoteClick: () => void;
  onWhatsAppClick: () => void;
  onAddToCart: (productId: string) => void;
  onDiscoverMore: () => void;
  onMembershipClick: () => void;
  onInsightClick: (insightId: string) => void;
  onCategoryClick: (categoryId: string) => void;
  onAditraxStoreClick: () => void;
};
