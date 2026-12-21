/**
 * /media-kit content: the press photo, the name and title to print, and how
 * to get in touch. The intro (bio) is the body of
 * `src/content/pages/media-kit.mdx`. New to this site; linked from the footer only.
 */
import type { MediaContact, PressPhoto } from './types';
import { SITE, SOCIALS } from '../config/site';
import portrait from '../assets/home/portrait.webp';

export const name = SITE.author;

export const title = 'AI First Craftsman & Coach, Mobile Services Lead at Mindera';

export const photo: PressPhoto = {
  image: portrait,
  alt: 'Pedro Vicente on stage with a headset microphone and a presentation clicker',
};

const linkedin = SOCIALS.find((social) => social.icon === 'linkedin')!;

export const contacts: MediaContact[] = [
  {
    id: 'email',
    label: 'Professional email',
    value: 'pedro.vicente@mindera.com',
    href: 'mailto:pedro.vicente@mindera.com',
    icon: 'mail',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: 'linkedin.com/in/neteinstein',
    href: linkedin.href,
    icon: 'linkedin',
  },
];
