export type NavItem = {
  id: string;
  label: string;
  path: string;
};

export type ContactInfo = {
  company: string;
  officeAddress: string;
  warehouseAddress: string;
  phone: string;
  email: string;
  whatsapp: string;
  instagram: string;
};

export type HeaderCopy = {
  languageAria: string;
  searchPlaceholder: string;
  searchAria: string;
  login: string;
  cartAria: string;
  menu: string;
  close: string;
  primaryNav: string;
  brandHome: string;
};

export type FooterColumn = {
  title: string;
  links: NavItem[];
};
