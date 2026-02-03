import { NavItem, Service, PortfolioItem, SocialLink } from './types';

export const NAV_ITEMS: NavItem[] = [
  { name: 'Início', href: '#hero' },
  { name: 'Serviços', href: '#services' },
  { name: 'Portfólio', href: '#portfolio' },
  { name: 'Sobre Nós', href: '#about' },
  { name: 'Contato', href: '#contact' },
];

export const SERVICES: Service[] = [
  {
    icon: '💻', // Placeholder icon
    title: 'Criação de Sites Personalizados',
    description: 'Desenvolvemos sites modernos, responsivos e otimizados para oferecer a melhor experiência ao usuário e alcançar seus objetivos de negócio. Do planejamento à implementação, garantimos uma presença digital impactante.',
  },
  {
    icon: '🎨', // Placeholder icon
    title: 'Design Gráfico e Identidade Visual',
    description: 'Criamos identidades visuais marcantes, logotipos, materiais de marketing e designs para mídias sociais que refletem a essência da sua marca e se destacam no mercado. Transformamos ideias em visuais memoráveis.',
  },
  {
    icon: '📈', // Placeholder icon
    title: 'Otimização SEO',
    description: 'Aumente a visibilidade do seu site nos motores de busca com nossas estratégias de SEO. Melhore o ranking, atraia mais tráfego orgânico e alcance um público maior.',
  },
  {
    icon: '📱', // Placeholder icon
    title: 'Design Responsivo',
    description: 'Garanta que seu site ou aplicação tenha uma aparência impecável e funcione perfeitamente em qualquer dispositivo, do desktop ao mobile, proporcionando uma experiência consistente.',
  },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 1,
    title: 'E-commerce Fashion',
    category: 'Criação de Site',
    imageUrl: 'https://picsum.photos/600/400?random=1',
    description: 'Um e-commerce elegante e funcional para uma boutique de moda, com foco na experiência do usuário e conversão.',
    externalUrl: 'https://www.ecommerce-fashion.com.br', // Exemplo de URL externa
  },
  {
    id: 2,
    title: 'Branding para Startup Tech',
    category: 'Design Gráfico',
    imageUrl: 'https://picsum.photos/600/400?random=2',
    description: 'Desenvolvimento completo da identidade visual, incluindo logotipo, paleta de cores e tipografia para uma startup de tecnologia inovadora.',
    externalUrl: 'https://www.startup-tech.com.br/branding', // Exemplo de URL externa
  },
  {
    id: 3,
    title: 'Website Institucional',
    category: 'Criação de Site',
    imageUrl: 'https://picsum.photos/600/400?random=3',
    description: 'Design e desenvolvimento de um site corporativo moderno e informativo para uma empresa de consultoria.',
    externalUrl: 'https://www.consultoria-exemplo.com.br', // Exemplo de URL externa
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { icon: 'BsInstagram', href: 'https://instagram.com/santorovantt', name: 'Instagram' },
  { icon: 'BsFacebook', href: 'https://facebook.com/santorovantt', name: 'Facebook' },
  { icon: 'BsLinkedin', href: 'https://linkedin.com/company/santorovantt', name: 'LinkedIn' },
];