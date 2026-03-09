import {
  LayoutDashboard,
  MessageCircle,
  Users,
  Wallet,
  FileText,
  Settings,
  LucideIcon,
} from 'lucide-react';
import {
  ColorPalette,
  bluePalette,
  emeraldPalette,
  amberPalette,
  purplePalette,
  grayPalette,
} from '@/configs/color-palette.ts';

export type MenuSidebar = SingleTabMenuSidebar | GroupTabMenuSidebar;

export type SingleTabMenuSidebar = {
  type: 'single';
  title: string;
  icon: LucideIcon;
  url: string;
  palette?: ColorPalette;
};

export type GroupTabMenuSidebar = {
  type: 'group';
  title: string;
  icon: LucideIcon;
  url: string;
  palette?: ColorPalette;
  items: Array<SubItemMenuSidebar>;
};

export type SubItemMenuSidebar = {
  title: string;
  url: string;
};

export const menuMainSidebar: Array<MenuSidebar> = [
  {
    type: 'single',
    title: 'Bảng điều khiển',
    icon: LayoutDashboard,
    url: '/dashboard',
    palette: bluePalette,
  },
  {
    type: 'single',
    title: 'Chat',
    icon: MessageCircle,
    url: '/chat',
    palette: bluePalette,
  },
  {
    type: 'single',
    title: 'Mạng xã hội',
    icon: Users,
    url: '/social',
    palette: emeraldPalette,
  },
  {
    type: 'single',
    title: 'Tài chính',
    icon: Wallet,
    url: '/finance',
    palette: amberPalette,
  },
  {
    type: 'single',
    title: 'Blog',
    icon: FileText,
    url: '/blog',
    palette: purplePalette,
  },
];

export const menuSystemSidebar: Array<MenuSidebar> = [
  {
    type: 'single',
    title: 'Cài đặt',
    icon: Settings,
    url: '/settings',
    palette: grayPalette,
  },
];
