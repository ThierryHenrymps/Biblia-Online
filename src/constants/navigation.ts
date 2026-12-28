import type { Href } from 'expo-router';

import type { AppIconName } from '@/components/ui/app-icon';

interface Destination {
  href: Href;
  title: string;
  description: string;
  icon: AppIconName;
}

/** Usado pelos cards da tela inicial e pelo menu lateral. */
export const DESTINATIONS: Destination[] = [
  { href: '/biblia', title: 'A Bíblia Completa', description: 'Todos os livros da Palavra de\u00a0Deus', icon: 'book' },
  { href: '/busca', title: 'Busca Rápida', description: 'Encontre versículos com\u00a0facilidade', icon: 'search' },
  { href: '/mensagens', title: 'Mensagens Diárias', description: 'Inspiração todos os dias', icon: 'heart' },
  { href: '/favoritos', title: 'Favoritos', description: 'Salve seus versículos preferidos', icon: 'bookmark' },
];
