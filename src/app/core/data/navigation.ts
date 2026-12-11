import { NavItem } from '@core/models/nav-item';

export const NAV_ITEMS: NavItem[] = [
  { id: 'about', label: 'Sobre' },
  { id: 'projects', label: 'Projetos' },
  { id: 'skills', label: 'Stack' },
  { id: 'career', label: 'Experiência' },
];

export const MOBILE_NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Início' },
  ...NAV_ITEMS,
  { id: 'contact', label: 'Contato' },
];
