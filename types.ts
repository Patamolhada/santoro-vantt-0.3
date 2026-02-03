export interface NavItem {
  name: string;
  href: string;
}

export interface Service {
  icon: string; // Placeholder for icon class or URL
  title: string;
  description: string;
}

export interface PortfolioItem {
  id: number;
  title: string;
  category: string;
  imageUrl: string;
  description: string;
  externalUrl?: string; // Optional URL for the live project
}

export interface SocialLink {
  icon: string; // Placeholder for icon class or URL
  href: string;
  name: string;
}