import { DASHBOARD_ICON, DCF_ICON, DDM_ICON, FAVORITES_ICON } from '.';
import type { NavLinkType } from '../types/navLink';

export const menu: NavLinkType[] = [
  {
    name: 'Dashboard',
    iconSrc: DASHBOARD_ICON,
    alt: 'dashboard',
    path: '/',
  },
  {
    name: 'DCF',
    iconSrc: DCF_ICON,
    alt: 'dcf',
    path: '/dcf',
  },
  {
    name: 'DDM',
    iconSrc: DDM_ICON,
    alt: 'ddm',
    path: '/ddm',
  },
  {
    name: 'Favorites',
    iconSrc: FAVORITES_ICON,
    alt: 'favorites',
    path: '/favorites',
  },
];
