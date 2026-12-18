import type { ImageMetadata } from 'astro';

/** Shapes for /ai — the AI topics I'm working on, one block each. */

/** One AI topic: what it is, where it lives, and a banner (or a click-to-play video). */
export interface AiTopic {
  /** Anchor id, so a link can land on one topic. */
  id: string;
  /** Small label above the title ("Courses", "Open source"). */
  eyebrow: string;
  title: string;
  /** Paragraphs. */
  description: string[];
  /** Where it lives — usually its own site, or a page here (base-free, like `/my-apps#ai`). */
  href: string;
  /** The button's label. */
  cta: string;
  image: ImageMetadata;
  imageAlt: string;
  /** A self-hosted video that plays in the banner's place. Files best first, as `?url` imports. */
  videoFile?: { src: string; type: string }[];
}
