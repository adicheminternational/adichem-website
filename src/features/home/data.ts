import type { Messages } from "../../shared/lib/i18n";
import type {
  CategoryItem,
  ClientLogo,
  FeaturedProduct,
  GalleryItem,
  InsightItem,
  TrustItem,
} from "./types";

export const clients: ClientLogo[] = [
  { id: "amr", name: "PT Abadi Mineral Resources", logoSrc: "/clients/amr.avif" },
  { id: "bmr", name: "BMR", logoSrc: "/clients/bmr.avif" },
  { id: "bpm", name: "BPM", logoSrc: "/clients/bpm.avif" },
  { id: "silo", name: "Silo", logoSrc: "/clients/silo.avif" },
];

export const whatsappPhone =
  import.meta.env.VITE_WHATSAPP_PHONE?.trim() || "628157188879";

const featuredMeta = [
  {
    id: "adicetane-300",
    price: 52000,
    compareAt: 65000,
    tone: "diesel" as const,
    imageSrc: "/products/adicetane.png",
  },
  {
    id: "adicetane-1l",
    price: 145000,
    compareAt: 175000,
    tone: "diesel" as const,
    imageSrc: "/products/trio.png",
  },
  {
    id: "adimax-100",
    price: 98000,
    compareAt: 120000,
    tone: "cleaner" as const,
    imageSrc: "/products/adimax-f2.png",
  },
  {
    id: "adimax-1l",
    price: 285000,
    compareAt: 330000,
    tone: "cleaner" as const,
    imageSrc: "/products/adimax-f2.png",
  },
  {
    id: "adioctane-pack",
    price: 75000,
    compareAt: 89000,
    tone: "octane" as const,
    imageSrc: "/products/adioctane.png",
  },
];

export function buildHomeContent(messages: Messages) {
  const { home, common } = messages;

  const trustItems: TrustItem[] = [
    {
      id: "delivery",
      title: home.trust.deliveryTitle,
      description: home.trust.deliveryDesc,
      icon: "delivery",
    },
    {
      id: "consult",
      title: home.trust.consultTitle,
      description: home.trust.consultDesc,
      icon: "consult",
    },
    {
      id: "support",
      title: home.trust.supportTitle,
      description: home.trust.supportDesc,
      icon: "support",
    },
  ];

  const categories: CategoryItem[] = [
    {
      id: "adicetane",
      name: "ADICETANE",
      label: home.categories.adicetaneLabel,
      tone: "diesel",
      imageSrc: "/products/adicetane.png",
      functions: [home.categories.adicetaneFn1, home.categories.adicetaneFn2],
      effects: [home.categories.adicetaneEf1, home.categories.adicetaneEf2],
    },
    {
      id: "adimax-f2",
      name: "ADIMAX F2",
      label: home.categories.adimaxLabel,
      tone: "cleaner",
      imageSrc: "/products/adimax-f2.png",
      functions: [home.categories.adimaxFn1, home.categories.adimaxFn2],
      effects: [home.categories.adimaxEf1, home.categories.adimaxEf2],
    },
    {
      id: "adioctane",
      name: "ADIOCTANE",
      label: home.categories.adioctaneLabel,
      tone: "octane",
      imageSrc: "/products/adioctane.png",
      functions: [home.categories.adioctaneFn1, home.categories.adioctaneFn2],
      effects: [
        home.categories.adioctaneEf1,
        home.categories.adioctaneEf2,
        home.categories.adioctaneEf3,
      ],
    },
  ];

  const gallery: GalleryItem[] = [
    {
      id: "g1",
      label: home.gallery.g1,
      imageSrc: "/carousel-home/01-operasi-tambang.jpg",
      thumbSrc: "/carousel-home/01-operasi-tambang.jpg",
      tone: "slate",
    },
    {
      id: "g2",
      label: home.gallery.g2,
      imageSrc: "/carousel-home/02-alat-berat.jpg",
      thumbSrc: "/carousel-home/02-alat-berat.jpg",
      tone: "gold",
    },
    {
      id: "g3",
      label: home.gallery.g3,
      imageSrc: "/carousel-home/03-penanganan-bahan-bakar.jpg",
      thumbSrc: "/carousel-home/03-penanganan-bahan-bakar.jpg",
      tone: "diesel",
    },
    {
      id: "g4",
      label: home.gallery.g4,
      imageSrc: "/carousel-home/04-teknisi-lapangan.jpg",
      thumbSrc: "/carousel-home/04-teknisi-lapangan.jpg",
      tone: "forest",
    },
    {
      id: "g5",
      label: home.gallery.g5,
      imageSrc: "/carousel-home/05-logistik-depo.png",
      thumbSrc: "/carousel-home/05-logistik-depo.png",
      tone: "slate",
    },
    {
      id: "g6",
      label: home.gallery.g6,
      imageSrc: "/carousel-home/06-verifikasi-laboratorium.jpg",
      thumbSrc: "/carousel-home/06-verifikasi-laboratorium.jpg",
      tone: "forest",
    },
    {
      id: "g7",
      label: home.gallery.g7,
      imageSrc: "/carousel-home/07-koridor-armada.jpg",
      thumbSrc: "/carousel-home/07-koridor-armada.jpg",
      tone: "gold",
    },
    {
      id: "g8",
      label: home.gallery.g8,
      imageSrc: "/carousel-home/08-detail-injektor.jpg",
      thumbSrc: "/carousel-home/08-detail-injektor.jpg",
      tone: "diesel",
    },
    {
      id: "g9",
      label: home.gallery.g9,
      imageSrc: "/carousel-home/09-inspeksi-lokasi.webp",
      thumbSrc: "/carousel-home/09-inspeksi-lokasi.webp",
      tone: "slate",
    },
  ];

  const featuredProducts: FeaturedProduct[] = [
    { ...featuredMeta[0], name: home.featured.p1Name, blurb: home.featured.p1Blurb },
    { ...featuredMeta[1], name: home.featured.p2Name, blurb: home.featured.p2Blurb },
    { ...featuredMeta[2], name: home.featured.p3Name, blurb: home.featured.p3Blurb },
    { ...featuredMeta[3], name: home.featured.p4Name, blurb: home.featured.p4Blurb },
    { ...featuredMeta[4], name: home.featured.p5Name, blurb: home.featured.p5Blurb },
  ];

  const insights: InsightItem[] = [
    {
      id: "insight-1",
      title: home.insights.i1Title,
      excerpt: home.insights.i1Excerpt,
      author: home.insights.author,
      dateLabel: home.insights.i1Date,
      imageSrc: "/blog/01-harga-aditif-diesel.svg",
      tone: "slate",
    },
    {
      id: "insight-2",
      title: home.insights.i2Title,
      excerpt: home.insights.i2Excerpt,
      author: home.insights.author,
      dateLabel: home.insights.i2Date,
      imageSrc: "/blog/02-biodiesel-b40-checklist.svg",
      tone: "forest",
    },
    {
      id: "insight-3",
      title: home.insights.i3Title,
      excerpt: home.insights.i3Excerpt,
      author: home.insights.author,
      dateLabel: home.insights.i3Date,
      imageSrc: "/blog/03-hasil-cleaner-additive.svg",
      tone: "gold",
    },
  ];

  return {
    hero: {
      kicker: home.hero.kicker,
      headline: home.hero.headline,
      support: home.hero.support,
      primaryCta: home.hero.primaryCta,
      secondaryCta: home.hero.secondaryCta,
      aria: home.hero.aria,
      mediaLabel: common.heroMedia,
      proofSupply: home.hero.proofSupply,
      proofConsult: home.hero.proofConsult,
      proofSla: home.hero.proofSla,
      carouselLabel: home.hero.carouselLabel,
      products: [
        {
          id: "adicetane",
          src: "/products/adicetane.png",
          alt: home.hero.adicetaneAlt,
        },
        {
          id: "adimax-f2",
          src: "/products/adimax-f2.png",
          alt: home.hero.adimaxAlt,
        },
        {
          id: "adioctane",
          src: "/products/adioctane.png",
          alt: home.hero.adioctaneAlt,
        },
        {
          id: "trio",
          src: "/products/trio.png",
          alt: home.hero.trioAlt,
        },
      ],
    },
    trustItems,
    trustWaCta: home.trust.waCta,
    categories,
    categoriesSection: {
      title: home.categories.title,
      subtitleDesktop: home.categories.subtitleDesktop,
      subtitleMobile: home.categories.subtitleMobile,
    },
    labels: {
      functions: common.functions,
      effects: common.effects,
      addToCart: common.addToCart,
      operations: common.operations,
      membershipMedia: common.membershipMedia,
    },
    aditrax: {
      title: "ADITRAX",
      logoSrc: "/aditrax/icon.avif",
      storeBadgeSrc: "/aditrax/google-play.avif",
      storeUrl:
        "https://play.google.com/store/apps/details?id=com.adichem.aditrax&pcampaignid=web_share",
      eyebrow: home.aditrax.eyebrow,
      subtitle: home.aditrax.subtitle,
      description: home.aditrax.description,
      cta: home.aditrax.cta,
      carouselLabel: home.aditrax.carouselLabel,
      slides: [
        {
          id: "home",
          src: "/aditrax/home.png",
          alt: home.aditrax.slideHomeAlt,
        },
        {
          id: "efficiency",
          src: "/aditrax/efisiensi.png",
          alt: home.aditrax.slideEfficiencyAlt,
        },
        {
          id: "service",
          src: "/aditrax/perawatan.png",
          alt: home.aditrax.slideServiceAlt,
        },
      ],
      features: [
        {
          id: "home",
          title: home.aditrax.featureHomeTitle,
          body: home.aditrax.featureHomeBody,
        },
        {
          id: "efficiency",
          title: home.aditrax.featureEfficiencyTitle,
          body: home.aditrax.featureEfficiencyBody,
        },
        {
          id: "service",
          title: home.aditrax.featureServiceTitle,
          body: home.aditrax.featureServiceBody,
        },
      ],
    },
    clients,
    clientsTitle: home.clientsTitle,
    gallery,
    galleryAria: home.gallery.aria,
    mission: {
      title: home.mission.title,
      body: home.mission.body,
      values: [
        { id: "pickup", label: home.mission.pickup },
        { id: "consult", label: home.mission.consult },
        { id: "certified", label: home.mission.certified },
        { id: "rewards", label: home.mission.rewards },
      ],
      cta: home.mission.cta,
    },
    featuredProducts,
    featuredSection: {
      title: home.featured.title,
      subtitleDesktop: home.featured.subtitleDesktop,
      subtitleMobile: home.featured.subtitleMobile,
    },
    insights,
    insightsSection: {
      title: home.insights.title,
      subtitleDesktop: home.insights.subtitleDesktop,
      subtitleMobile: home.insights.subtitleMobile,
    },
    membership: {
      title: home.membership.title,
      body: home.membership.body,
      cta: home.membership.cta,
    },
    quoteMessage: home.quoteMessage,
  };
}
