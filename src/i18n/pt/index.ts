/**
 * European Portuguese, keyed by the English source text. One module per area
 * of the site, mirroring `src/data/`; `ui` holds the shared chrome. Prose
 * lives in `src/content/pages/pt/*.mdx` instead.
 */
import type { Catalog } from '..';
import { ai } from './ai';
import { apps } from './apps';
import { articles } from './articles';
import { donate } from './donate';
import { feedbackTalk } from './feedback-talk';
import { friendApps } from './friend-apps';
import { games } from './games';
import { hobbies } from './hobbies';
import { home } from './home';
import { icebreakers } from './icebreakers';
import { improver } from './improver';
import { mediaKit } from './media-kit';
import { podcasts } from './podcasts';
import { porto } from './porto';
import { privacy } from './privacy';
import { portoKids } from './porto-kids';
import { talks } from './talks';
import { tech } from './tech';
import { tesla } from './tesla';
import { tools } from './tools';
import { ui } from './ui';
import { wishlist } from './wishlist';
import { workshops } from './workshops';

export const pt: Catalog = {
  ...ui,
  ...home,
  ...tech,
  ...talks,
  ...podcasts,
  ...improver,
  ...feedbackTalk,
  ...icebreakers,
  ...workshops,
  ...articles,
  ...apps,
  ...privacy,
  ...friendApps,
  ...tools,
  ...games,
  ...hobbies,
  ...porto,
  ...portoKids,
  ...tesla,
  ...donate,
  ...wishlist,
  ...ai,
  ...mediaKit,
};
