import type { ImageMetadata } from 'astro';

/** Shapes for /media-kit. */

/** The press photo, offered for download at full size. */
export interface PressPhoto {
  image: ImageMetadata;
  alt: string;
}

/** A way for press and event organisers to reach me. */
export interface MediaContact {
  /** Stable key for the card. */
  id: string;
  label: string;
  /** What is shown on the card: the address or profile handle. */
  value: string;
  href: string;
  icon: 'linkedin' | 'mail';
}
