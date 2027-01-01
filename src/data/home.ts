/**
 * Home page content, ported from the Google Sites original
 * (https://www.neteinstein.org/ — crawl snapshot in `.crawl/report.json`).
 */
import type { Glimpse, Recent, Role } from './types';

import yellowBox from '../assets/home/yellow-box-podcast.webp';
import kid1 from '../assets/home/kids/kid-1.svg';
import kid2 from '../assets/home/kids/kid-2.svg';
import kid3 from '../assets/home/kids/kid-3.svg';
import acorda from '../assets/what-i-do/improver/workshop-classroom.webp';
import minderaJourneyMap from '../assets/what-i-do/tech-engineer/mindera-journey-map.webp';
import gamebox from '../assets/my-apps/gamebox-feature.webp';
import bachelorPartyBox from '../assets/my-apps/bachelor-party-box-feature.webp';
import pensatempo from '../assets/my-apps/pensatempo-feature.webp';
import abecedario from '../assets/my-apps/abecedario-feature.webp';
import desvioFatal from '../assets/my-apps/desvio-fatal-feature.webp';
import multiversoDaLoucura from '../assets/my-apps/multiverso-da-loucura-feature.webp';
import privateDnsMacos from '../assets/my-apps/private-dns-macos-feature.webp';
import perfsentient from '../assets/my-apps/perfsentient-feature.webp';
import dona from '../assets/my-apps/dona-feature.webp';
import familyTreeFramework from '../assets/my-apps/family-tree-framework-feature.webp';
import aiTraining from '../assets/home/ai-training.webp';
import skillsMarket from '../assets/ai/skills-market.webp';
import dashface from '../assets/my-apps/dashface-feature.webp';
import goodCompany from '../assets/my-apps/good-company-feature.webp';
import scamDetector from '../assets/my-apps/scam-detector-feature.webp';
import mathClash from '../assets/my-apps/math-clash-feature.webp';
import feedbackDecks from '../assets/what-i-do/improver/loopgain-feedback-decks.webp';
import windDown from '../assets/my-apps/wind-down-feature.webp';
import receipt2sheet from '../assets/my-apps/invoice2gdrive-feature.webp';
import calendarHub from '../assets/my-apps/calendar-hub-feature.webp';
import podcastShorts from '../assets/my-apps/podcast-shorts-feature.webp';
import promptsCollection from '../assets/my-apps/prompts-collection-feature.webp';
import espec from '../assets/my-apps/espec-feature.webp';
import instaMaps from '../assets/my-apps/instamaps-feature.webp';
import instaProducts from '../assets/my-apps/instaproducts-feature.webp';
import smsToolbox from '../assets/my-apps/sms-redirect-feature.webp';
import familyMoments from '../assets/my-apps/family-moments-feature.webp';
import coupleMoments from '../assets/my-apps/couple-moments-feature.webp';
import netWorth from '../assets/my-apps/net-worth-feature.webp';
import mathClashApp from '../assets/my-apps/math-clash-feature.webp';
import memoryClash from '../assets/my-apps/memory-clash-feature.webp';
import halloweenMinder from '../assets/my-apps/halloween-minder-feature.webp';
import privateDns from '../assets/my-apps/private-dns-changer-feature.webp';
import wifiDoctor from '../assets/my-apps/signum-wifi-feature.webp';
import gameNightArticle from '../assets/what-i-do/articles/game-night-medium.webp';
import appsArticle from '../assets/what-i-do/articles/apps-ive-written-medium.webp';
import mediumLogo from '../assets/what-i-do/articles/medium-logo.webp';

export const welcome = {
  title: 'Welcome to my little virtual home',
  /** Rendered with a 🍪 after it, as on the original. */
  cookies: 'Do you want some cookies?',
};

export const roles: Role[] = [
  {
    emoji: '👨‍👩‍👦‍👦',
    text: ['Husband & Father of '],
    // Drawn from a photo of the boys, in the order the original's 👱🏻‍♂️👨🏽👨🏼‍🦲 listed them.
    portraits: { drawings: [kid1, kid2, kid3], label: 'three boys' },
  },
  {
    emoji: '📱',
    text: [
      'Mobile Services Lead & Improver @ ',
      { label: 'Mindera', href: 'https://www.mindera.com' },
    ],
  },
  { emoji: '🧠', text: ['AI Coach'] },
  {
    emoji: '🔁',
    text: [
      'Helping ',
      { label: 'teams get better', href: '/teams/workshops#improver' },
      ' with ',
      { label: 'LoopGain', href: 'https://loopgain.pedrovicente.pt' },
    ],
  },
  {
    emoji: '🎙️',
    text: ['Podcast Host @ ', { label: 'Mindera Yellow Box', href: '/what-i-do/podcasts' }],
  },
  {
    emoji: '🤖',
    past: true,
    text: ['Co-Founder of ', { label: 'GDG Porto', href: 'https://www.gdgporto.xyz' }],
  },
  {
    emoji: '🌶️',
    past: true,
    text: [
      'Used my prankster side to try to gather money for charities @ ',
      { label: 'O Que Arde Cura', href: '/what-i-do/podcasts' },
    ],
  },
];

export const glimpses: Glimpse[] = [
  {
    title: 'Mobile Lead, AI-Enabled SDLC Craftsman at Mindera',
    href: '/what-i-do/tech-engineer',
    description: [
      'My journey at ',
      { label: 'Mindera', href: 'https://www.mindera.com' },
      ', project by project, from Developer to Mobile Lead & AI Coach',
    ],
    cta: { label: 'Tech Engineer', href: '/what-i-do/tech-engineer' },
    image: minderaJourneyMap,
    imageAlt:
      'Hand-drawn map titled "Pedro Vicente" tracing a path from "Arrived Mindera" through flags for NAP 2016, TUI 2016, Waitrose 2016, Smartbox 2019, Rows 2020, New Look 2020, Waitrose 2021 and Kingfisher 2022, with a legend for TL (Tech Lead), BE (Back End) and DL (Delivery Lead)',
  },
  {
    title: 'Approvals Still Pending – Learning From Our AI Mistakes',
    href: '/what-i-do/talks-workshops',
    description: [
      'My talk at the Mindera AI Insights Event 2026: what our AI mistakes taught us about building software.',
    ],
    cta: { label: 'Talks', href: '/what-i-do/talks-workshops' },
    video: { provider: 'youtube', id: '8tqpijwZ7ao' },
  },
  {
    title: 'Leadership, Team Performance and Feedback Workshops',
    href: '/teams/workshops#improver',
    description: ["A team & feedback workshop for A'Corda, a non-profit summer camp association."],
    cta: { label: 'Coach', href: '/teams/workshops#improver' },
    image: acorda,
    imageAlt:
      'A facilitator stands by a screen while participants seated around classroom tables listen, smiling',
  },
  {
    title: 'Yellow Box Podcast',
    href: '/what-i-do/podcasts',
    description: [
      'Tech, business and cultural conversations about Mindera and software engineering in general',
    ],
    cta: { label: 'Podcasts', href: '/what-i-do/podcasts' },
    image: yellowBox,
    imageAlt: 'Pedro Vicente at a podcast microphone, next to the title "Mobile & Mindera"',
  },
];

/**
 * What's new on the site, newest first. The home page shows the latest four,
 * so adding one pushes the oldest off — delete it here when that happens.
 */
export const recent: Recent[] = [
  {
    kind: 'New game',
    date: '2027-01',
    title: 'Multiverso da Loucura',
    href: '/my-games#multiverso-da-loucura',
    description:
      "A New Year's Eve game show for 2 to 10 families or teams, played on the TV from a computer: questions about each family, duels, chaos cards and a scoreboard.",
    image: multiversoDaLoucura,
    imageAlt:
      'Multiverso da Loucura banner: a glowing portal app icon with an M, the title, the tagline "New Year\'s Eve, on the big screen.", the chips 2–10 families, 50 duels and On the TV, and two screens showing the standings after round 1 and a question about a family',
    links: [{ store: 'web', href: 'https://neteinstein.github.io/NewYearGame/' }],
  },
  {
    kind: 'New app',
    date: '2026-12',
    title: 'FamilyTreeFramework',
    href: '/my-apps#family-tree-framework',
    description:
      'Your family tree on one page: fork it and fill it in by hand or with an AI agent that searches the archives and cites every source.',
    image: familyTreeFramework,
    imageAlt:
      'FamilyTreeFramework banner: the title over a dark green background, the tagline "Faz fork e preenche com a tua família.", the chips Aberta · GitHub Pages, Com login · Cloudflare and Com IA · AGENTS.md, and the link github.com/neteinstein/FamilyTreeFramework',
    links: [{ store: 'web', href: 'https://neteinstein.github.io/FamilyTreeFramework/' }],
  },
  {
    kind: 'New site',
    date: '2026-12',
    title: 'Skills Market',
    href: 'https://skills.pedrovicente.pt',
    description:
      'Every open-source AI agent skill in one place, ranked by how often agents actually use them, plus Skill Scout to pick one for you.',
    image: skillsMarket,
    imageAlt:
      'The Skills Market home page: the headline "The AI skills your agent would vote for", the line "Humans browse. Agents vote by using." and a smiling purple robot holding a ballot box',
  },
  {
    kind: 'New article',
    date: '2026-12',
    title: 'How to delete a week of recurring Google Calendar events in one go',
    href: 'https://medium.com/code-procedure-and-rants/how-to-delete-a-week-of-recurring-google-calendar-events-in-one-go-11f0248b3bba',
    description:
      'Holiday week, school closed, calendar still full: a small Google Apps Script that clears recurring events between two dates and leaves the series alone.',
    image: mediumLogo,
    imageAlt: 'Medium logo',
    imageFit: 'contain',
  },
  {
    kind: 'New game',
    date: '2026-12',
    title: 'Desvio Fatal',
    href: '/my-games#desvio-fatal',
    description:
      'A 3D, first-person board game in the labyrinth of the Minotaur, for 2 to 7 heroes on one device, with school questions that buy the powers of the gods.',
    image: desvioFatal,
    imageAlt:
      'Desvio Fatal banner: a golden labyrinth app icon with the Minotaur\'s horns, the title, the subtitle "O Labirinto do Minotauro", the tagline "Race to the centre. Don\'t meet the Minotaur.", the chips 2–7 heroes, 3D maze and Quiz powers, and two phones showing a science question and the stone maze in first person',
    links: [{ store: 'web', href: 'https://desviofatal.pedrovicente.pt/' }],
  },
  {
    kind: 'New app',
    date: '2026-12',
    title: 'Signum Wi-Fi',
    href: '/my-apps#signum-wifi',
    description:
      'See which channels every Wi-Fi network around you takes up, what is on your network, and walk to a router or a Bluetooth device by its signal.',
    image: wifiDoctor,
    imageAlt:
      'Signum Wi-Fi banner: the app icon, Wi-Fi arcs over a pulse line, the tagline "See every Wi-Fi channel, and what is on your network", chips for 2.4 · 5 · 6 GHz, Devices and Signal tracker, and a phone showing the dashboard with 13 networks nearby and a live ping',
    links: [
      {
        store: 'google-play',
        href: 'https://play.google.com/store/apps/details?id=org.neteinstein.wifidoctor',
      },
    ],
  },
  {
    kind: 'New game',
    date: '2026-12',
    title: 'Abecedário',
    href: '/my-games#abecedario',
    description:
      'Learn the alphabet in Portuguese, alone or in pairs: hear a letter and tap it, or say it out loud into the microphone.',
    image: abecedario,
    imageAlt:
      'Abecedário banner: the app icon, three tiles with the letters A, B and C, the title, the tagline "Learn the alphabet, playing.", the chips Hear & tap and Say it aloud, and two phones showing the menu and a round with the F for Foca card',
    links: [{ store: 'web', href: 'https://abecedario.pedrovicente.pt/' }],
  },
  {
    kind: 'New site',
    date: '2026-12',
    title: 'AI Training',
    href: 'https://training.pedrovicente.pt',
    description:
      'Practical AI courses designed for your profession, for teachers, doctors and everyone else: no jargon, examples from your daily work.',
    image: aiTraining,
    imageAlt:
      'The AI Training home page: the headline "Artificial Intelligence at your service", a See the courses button and course chips for teachers, attorneys and generic AI around a blue sparkle',
  },
  {
    kind: 'New app',
    date: '2026-09',
    title: 'DONA',
    href: '/my-apps#dona',
    description:
      'The unofficial Android app for DONA smart homes: every room on one screen, fingerprint unlock and automations on the phone.',
    image: dona,
    imageAlt:
      'DONA banner: a green house app icon, the tagline "Your home, back in your hands." and a phone showing the living room, kitchen and garage with their lights, blinds, sockets and garage door, next to a Movie night scene and a fingerprint unlock',
    links: [{ store: 'web', href: 'https://dona.pedrovicente.pt' }],
  },
  {
    kind: 'New article',
    date: '2026-11',
    title: 'Game night? I have you covered!',
    href: 'https://neteinstein.medium.com/game-night-i-have-you-covered-4f018b1fd479',
    description:
      'Every game I made, in one Medium post: party games, three that teach, a spooky maze and one still on the drawing board.',
    image: gameNightArticle,
    imageAlt:
      'App icons of my games scattered around a dotted circle on a dark background: a gift box with a balloon and a gamepad, plus and times signs, a four-colour flower, dice, a halo and devil horns, and a one-eyed pumpkin',
  },
  {
    kind: 'New article',
    date: '2026-11',
    title: 'Apps I’ve written',
    href: 'https://neteinstein.medium.com/apps-ive-written-b98f74892347',
    description:
      'Every app I’ve built, all of them free, grouped by where they run, in one Medium post.',
    image: appsArticle,
    imageAlt:
      'App icons of my apps scattered around a dotted circle on a dark background: a terminal prompt in a speech bubble, a calendar with sync arrows, a moon over hills, shields with an exclamation mark and a padlock, a checklist grid, a microphone and a watch face',
  },
  {
    kind: 'New article',
    date: '2026-10',
    title: 'My AI Toolkit',
    href: 'https://neteinstein.medium.com/my-ai-toolkit-096f057025c2',
    description:
      'AI made code cheap: the AI tools I use every day, shared like my lists of macOS apps, Android apps and Chrome extensions.',
    image: mediumLogo,
    imageAlt: 'Medium logo',
    imageFit: 'contain',
  },
  {
    kind: 'New app',
    date: '2026-12',
    title: 'Bachelor Party Box',
    href: '/my-games#bachelor-party-box',
    description:
      'The send-off, sorted: 39 games for bachelor and bachelorette parties to search, filter and play offline, plus web apps to play and sort out the party.',
    image: bachelorPartyBox,
    imageAlt:
      'Bachelor Party Box banner: a beer mug app icon with an engagement ring in the foam, the title, the tagline "The send-off, sorted.", the chips In person and Digital, and two phones showing the start screen and the Ring Hunt game',
    links: [{ store: 'web', href: 'https://bachelorpartybox.pedrovicente.pt/' }],
  },
  {
    kind: 'New app',
    date: '2026-12',
    title: 'Good Company',
    href: '/my-apps#good-company',
    description:
      "A little CRM for friendship, now on Google Play: birthdays, catch-ups and a gentle nudge before it's been too long.",
    image: goodCompany,
    imageAlt:
      "Good Company banner: five phones showing the home screen, a friend's page, the I'm with… check-in, the Coming up agenda in dark mode and AI ideas",
    links: [
      {
        store: 'google-play',
        href: 'https://play.google.com/store/apps/details?id=org.goodcompany.app',
      },
    ],
  },
  {
    kind: 'New app',
    date: '2026-11',
    title: 'Receipt2Sheet',
    href: '/my-apps#invoice2gdrive',
    description:
      'Scan a Portuguese invoice: it becomes a row in your Google Sheet and its photo lands in your Drive. Now on Google Play.',
    image: receipt2sheet,
    imageAlt:
      'Receipt2Sheet banner: a receipt-with-a-checkmark app icon, the tagline "Scan the QR code. Snap the invoice. It lands in your Sheet.", the points Portuguese invoice QR codes, A row in your Google Sheet and The photo in your Google Drive, and a receipt with a QR code next to a spreadsheet with a new row',
    links: [
      {
        store: 'google-play',
        href: 'https://play.google.com/store/apps/details?id=org.neteinstein.receipt2sheet',
      },
      { store: 'web', href: 'https://receipt2sheet.pedrovicente.pt/' },
    ],
  },
  {
    kind: 'New app',
    date: '2026-11',
    title: 'Wind-down',
    href: '/my-apps#wind-down',
    description:
      'Your Mac, winding down with you: sound off, screen dimmed and warm at night, all back in the morning.',
    image: windDown,
    imageAlt:
      'Wind-down banner: the title "Your Mac, winding down with you." over a night sky, and the menu bar menu showing "Wind down, winding down until 7:00 AM" with the sound going down, the screen dimmed and warmer, Focus on and Slack and Mail quit until the morning',
    links: [{ store: 'macos', href: 'https://wind-down.pedrovicente.pt/#install' }],
  },
  {
    kind: 'New app',
    date: '2026-11',
    title: 'GameBox',
    href: '/my-games#gamebox',
    description:
      'Game night, sorted: 346 party games for the room and web games to play together on one screen, in one app.',
    image: gamebox,
    imageAlt:
      'GameBox banner: a gift-box app icon with a balloon and a play button, the title, the tagline "Game night, sorted.", the chips In person and Digital, and two phones showing the home screen and the digital games',
    links: [
      {
        store: 'google-play',
        href: 'https://play.google.com/store/apps/details?id=org.neteinstein.gamebox',
      },
      { store: 'web', href: 'https://gamebox.pedrovicente.pt/' },
    ],
  },
  {
    kind: 'New game',
    date: '2026-11',
    title: 'Pensatempo',
    href: '/my-games#pensatempo',
    description:
      'A quiz board game for 2 to 10 players on one device: roll the die, get the question right and reach square 75 first.',
    image: pensatempo,
    imageAlt:
      'Pensatempo banner: the app icon, a white die with coloured dots, next to the title and the tagline "Quiz board game, 2–10 players"',
    links: [{ store: 'web', href: 'https://pensatempo.pedrovicente.pt/' }],
  },
  {
    kind: 'New app',
    date: '2026-11',
    title: 'Private DNS for macOS',
    href: '/my-apps#private-dns-macos',
    description:
      "Encrypted DNS from your Mac's menu bar: one click and every app looks up sites over TLS.",
    image: privateDnsMacos,
    imageAlt:
      'Private DNS for macOS banner: the title "One click. Encrypted DNS." over a log of DNS lookups now encrypted with Cloudflare, and the menu bar menu showing "Private DNS: Cloudflare" and "Provider is answering"',
    links: [
      {
        store: 'macos',
        href: 'https://github.com/neteinstein/MacOS-MenuBar-DNS-Changer/blob/main/docs/download.md',
      },
    ],
  },
  {
    kind: 'New app',
    date: '2026-11',
    title: 'Perfsentient',
    href: '/my-apps#perfsentient',
    description:
      "Your phone's watchdog: finds the apps draining your battery or showing pop-up ads, in one daily report.",
    image: perfsentient,
    imageAlt:
      'Perfsentient banner: a shield with a heartbeat line, the title, the tagline "Find the apps that slow your phone, show ads or drain your battery." and two phones showing today\'s health score and a list of flagged apps',
    links: [
      {
        store: 'google-play',
        href: 'https://play.google.com/store/apps/details?id=org.neteinstein.perfsentient',
      },
      { store: 'apk', href: 'https://github.com/neteinstein/Perfsentient/releases/latest' },
    ],
  },
  {
    kind: 'Watch face',
    date: '2026-11',
    title: 'Dashface',
    href: '/my-apps#dashface',
    description:
      'A battery-friendly Wear OS watch face: health bars around the bezel, the weather and your next meetings in the middle.',
    image: dashface,
    imageAlt:
      'Dashface banner: the tagline "Your day at a glance, on your wrist." next to a round watch face showing the weather for morning, afternoon and night, the time 10:08, the next two meetings, a skin temperature bar and, around the bezel, battery bars, a trail of footprints for steps, weather icons for stress and a heartbeat line for heart rate',
    links: [
      {
        store: 'google-play',
        href: 'https://play.google.com/store/apps/details?id=org.neteinstein.dashface',
      },
    ],
  },
  {
    kind: 'Browser extension',
    date: '2026-11',
    title: 'Scam Detector',
    href: '/my-apps#scam-detector',
    description:
      'Warns you before a fake login, a brand-new domain or a marketplace chat scam gets your money.',
    image: scamDetector,
    imageAlt:
      'Scam Detector banner: a red shield with an exclamation mark, the title and the tagline "Warns you before a fake login, a brand-new domain or a marketplace chat scam gets your money."',
  },
  {
    kind: 'New app',
    date: '2026-11',
    title: 'Calendar Hub',
    href: '/my-apps#calendar-hub',
    description:
      'A macOS menu bar app that copies meetings from your other calendars into your main one, so nobody books over them.',
    image: calendarHub,
    imageAlt:
      'Calendar Hub demo: a client calendar next to the main calendar, where each meeting is copied as "[Calendar A] meeting name" with a Teams Join button, under the heading "Named by its calendar."',
    links: [{ store: 'macos', href: 'https://calendarhub.pedrovicente.pt/#install' }],
  },
  {
    kind: 'New app',
    date: '2026-11',
    title: 'AI Podcast Short Editor',
    href: '/my-apps#podcast-shorts',
    description:
      'One command turns a podcast episode into vertical shorts: the crop follows who is talking and captions light up word by word.',
    image: podcastShorts,
    imageAlt:
      'AI Podcast Short Editor demo: a two-person podcast frame with a yellow box around the speaker, turned into a vertical short captioned "So who decides what ships?", under the heading "Frames whoever\'s talking. Captions, word by word."',
    links: [{ store: 'github', href: 'https://github.com/Mindera/AI-Podcast-Short-Editor' }],
  },
  {
    kind: 'New app',
    date: '2026-11',
    title: 'Prompts Collection',
    href: '/my-apps#prompts-collection',
    description:
      'Real-world AI prompts and routines that automate everyday life, ready to copy: weekly meals and groceries.',
    image: promptsCollection,
    imageAlt:
      'Prompts Collection banner: a speech bubble with a command prompt, the title, the tagline "Real-world AI prompts and routines that automate everyday life." and cards for Weekly Meals and Weekly Groceries',
    links: [{ store: 'github', href: 'https://github.com/neteinstein/prompts-collection' }],
  },
  {
    kind: 'New app',
    date: '2026-11',
    title: 'Enterprise Spec Driven Development',
    href: '/my-apps#espec',
    description:
      'Spec-driven development for teams where each function has a different AI, from product to code.',
    image: espec,
    imageAlt:
      'Enterprise Spec Driven Development banner: a four-tile app icon, the name "espec", the tagline "Spec-driven development for teams where each function has a different AI." and cards for Product, The ticket and Engineering',
    links: [
      { store: 'github', href: 'https://github.com/Mindera/Enterprise-Spec-Driven-Development' },
    ],
  },
  {
    kind: 'New page',
    date: '2026-11',
    title: 'My Games',
    href: '/my-games',
    description:
      'Games for 2 to 4 players on one screen: MathClash, Memory Clash and Halloween Minder, free in the browser.',
    image: mathClash,
    imageAlt:
      'MathClash banner: the app icon, a blue and red square split by a diagonal with a plus and a times sign, next to the title and the tagline "Two players, one screen"',
  },
  {
    kind: 'Talk',
    date: '2026-10',
    title: 'Don’t wait for the chaos to think about feedback',
    href: '/teams/feedback',
    description:
      'The slides behind LoopGain feedback sessions: why feedback matters, how a session runs and how to facilitate one.',
    image: feedbackDecks,
    imageAlt:
      'Two LoopGain card boxes: the “Feedback Sessions Deck” and the Portuguese “Baralho para sessões de feedback”',
  },
  {
    kind: 'New app',
    date: '2026-06',
    title: 'SMS Toolbox',
    href: '/my-apps#sms-redirect',
    description:
      'Back up and restore your texts with your own Gmail, plus forwarding rules and scheduled SMS. On Google Play.',
    image: smsToolbox,
    imageAlt:
      'SMS Toolbox banner: a speech-bubble app icon, the tagline "Back up & restore your texts with your own Gmail. Plus forwarding rules and scheduled SMS." and two phones showing the redirect rules and the Backup to Gmail screen',
    links: [
      {
        store: 'google-play',
        href: 'https://play.google.com/store/apps/details?id=com.neteinstein.smsredirect',
      },
    ],
  },
  {
    kind: 'New app',
    date: '2026-08',
    title: 'LoopGain Family',
    href: '/my-apps#family-moments',
    description:
      'Spark deeper conversations with the people you love: ice breakers, memories, values and future dreams. On Google Play.',
    image: familyMoments,
    imageAlt:
      'Family Moments banner: a campfire icon, the tagline "Spark deeper conversations with the people you love." and the topics Ice Breakers, Memories, Values and Future Dreams',
    links: [
      {
        store: 'google-play',
        href: 'https://play.google.com/store/apps/details?id=org.neteinstein.family',
      },
      { store: 'web', href: 'https://family.loopgain.org' },
    ],
  },
  {
    kind: 'New app',
    date: '2026-09',
    title: 'LoopGain Couples',
    href: '/my-apps#couple-moments',
    description:
      'Swipe your way to deeper conversations: 600+ prompts in 5 languages, 100% private. On Google Play.',
    image: coupleMoments,
    imageAlt:
      'Couple Moments banner: the app icon, the tagline "Swipe your way to deeper conversations", the badges 100% private, 5 languages and 600+ prompts, and two question cards',
    links: [
      {
        store: 'google-play',
        href: 'https://play.google.com/store/apps/details?id=org.neteinstein.couples',
      },
      { store: 'web', href: 'https://couples.loopgain.org' },
    ],
  },
  {
    kind: 'New app',
    date: '2026-10',
    title: 'Net Worth',
    href: '/my-apps#net-worth',
    description:
      'Family finances, together: import your bank statements, catch spending spikes early and look years ahead. In beta.',
    image: netWorth,
    imageAlt:
      'Net Worth banner: a rising-bar-chart app icon, the tagline "Family finances, together.", the points Import your bank statements, Catch spending spikes early and Look years ahead, and a phone showing the month\'s savings and a spending-spike alert',
    links: [{ store: 'web', href: 'https://networth.pedrovicente.pt/' }],
  },
  {
    kind: 'New game',
    date: '2026-10',
    title: 'MathClash',
    href: '/my-games#math-clash',
    description:
      'A maths game for 2 to 4 players at once: answer the sums right and paint the board in your colour.',
    image: mathClashApp,
    imageAlt:
      'MathClash banner: the app icon, a blue and red square split by a diagonal with a plus and a times sign, next to the title and the tagline "Two players, one screen"',
    links: [{ store: 'web', href: 'https://mathclash.pedrovicente.pt/' }],
  },
  {
    kind: 'New game',
    date: '2026-10',
    title: 'Memory Clash',
    href: '/my-games#memory-clash',
    description:
      'A memory game for 2 to 4 players at once: repeat the sequences and conquer the board.',
    image: memoryClash,
    imageAlt:
      'Memory Clash banner: the app icon next to the title and the tagline "Two players, one board"',
    links: [{ store: 'web', href: 'https://memoryclash.pedrovicente.pt/' }],
  },
  {
    kind: 'New game',
    date: '2026-10',
    title: 'Halloween Minder',
    href: '/my-games#halloween-minder',
    description:
      'A spooky, silly maze game: shoot eyeballs at zombies, witches and pumpkins and survive 100 levels.',
    image: halloweenMinder,
    imageAlt:
      'Halloween Minder banner: a spooky maze with monsters and the title "Halloween Minder"',
    links: [{ store: 'web', href: 'https://mindera.github.io/Halloween-Minder/' }],
  },
  {
    kind: 'New app',
    date: '2026-11',
    title: 'Private DNS Changer',
    href: '/my-apps#private-dns-changer',
    description:
      "One-tap on/off for Android's Private DNS, set to the provider you choose. On Google Play.",
    image: privateDns,
    imageAlt:
      'Private DNS Changer banner: a shield app icon, the tagline "Private DNS, one tap." and the app showing Private DNS on with a list of providers',
    links: [
      {
        store: 'google-play',
        href: 'https://play.google.com/store/apps/details?id=org.neteinstein.privatednschanger',
      },
    ],
  },
  {
    kind: 'New app',
    date: '2026-04',
    title: 'InstaMaps',
    href: '/my-apps#instamaps',
    description:
      'Share a Reel or TikTok, get a Google Maps pin: it reads the place off the video and opens it in Maps.',
    image: instaMaps,
    imageAlt:
      'InstaMaps banner: the app icon, a camera over a folded map with a pin, the title, the tagline "See the pin behind the Reel you just watched." and a phone showing a list of places found with an Open in Google Maps button',
    links: [{ store: 'github', href: 'https://github.com/neteinstein/InstaMaps' }],
  },
  {
    kind: 'New app',
    date: '2026-08',
    title: 'InstaProducts',
    href: '/my-apps#instaproducts',
    description:
      'Share a Reel or TikTok, get the product link: it spots what is featured and opens it on the Retailer that sells it.',
    image: instaProducts,
    imageAlt:
      'InstaProducts banner: the app icon, a shopping bag with a play button, the title, the tagline "Spot the product in the Reel you just watched." and a phone showing a list of products found with an Open on retailer button',
    links: [{ store: 'github', href: 'https://github.com/neteinstein/InstaProducts' }],
  },
];
