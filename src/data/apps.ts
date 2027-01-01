/**
 * /my-apps content, ported from the Google Sites original
 * (https://www.neteinstein.org/my-apps — crawl snapshot in `.crawl/report.json`).
 * Hero copy and the FAQ are prose and live in `src/content/pages/my-apps.mdx`.
 */
import type {
  AppGroup,
  AppListing,
  AppPlatform,
  AppStore,
  AppStoreBadge,
  AppsSupport,
  RichText,
} from './types';

import loopgain from '../assets/my-apps/loopgain-feature.webp';
import loopgainIcon from '../assets/my-apps/loopgain-icon.webp';
import familyMoments from '../assets/my-apps/family-moments-feature.webp';
import familyMomentsIcon from '../assets/my-apps/family-moments-icon.webp';
import coupleMoments from '../assets/my-apps/couple-moments-feature.webp';
import coupleMomentsIcon from '../assets/my-apps/couple-moments-icon.webp';
import goodCompany from '../assets/my-apps/good-company-feature.webp';
import goodCompanyIcon from '../assets/my-apps/good-company-icon.webp';
import goodCompanyDemoMp4 from '../assets/my-apps/good-company-demo.mp4?url';
import perfsentient from '../assets/my-apps/perfsentient-feature.webp';
import perfsentientIcon from '../assets/my-apps/perfsentient-icon.webp';
import smsRedirect from '../assets/my-apps/sms-redirect-feature.webp';
import smsRedirectIcon from '../assets/my-apps/sms-redirect-icon.webp';
import allowedNames from '../assets/my-apps/allowed-names-feature.webp';
import allowedNamesIcon from '../assets/my-apps/allowed-names-icon.webp';
import privateDns from '../assets/my-apps/private-dns-changer-feature.webp';
import privateDnsIcon from '../assets/my-apps/private-dns-changer-icon.webp';
import wifiDoctor from '../assets/my-apps/signum-wifi-feature.webp';
import wifiDoctorIcon from '../assets/my-apps/wifi-doctor-icon.webp';
import instaMaps from '../assets/my-apps/instamaps-feature.webp';
import instaMapsIcon from '../assets/my-apps/instamaps-icon.webp';
import instaProducts from '../assets/my-apps/instaproducts-feature.webp';
import instaProductsIcon from '../assets/my-apps/instaproducts-icon.webp';
import instaMapsDemoMp4 from '../assets/my-apps/instamaps-demo.mp4?url';
import instaProductsDemoMp4 from '../assets/my-apps/instaproducts-demo.mp4?url';
import invoice2gdrive from '../assets/my-apps/invoice2gdrive-feature.webp';
import invoice2gdriveIcon from '../assets/my-apps/invoice2gdrive-icon.webp';
import netWorth from '../assets/my-apps/net-worth-feature.webp';
import netWorthIcon from '../assets/my-apps/net-worth-icon.webp';
import mathClash from '../assets/my-apps/math-clash-feature.webp';
import mathClashIcon from '../assets/my-apps/math-clash-icon.webp';
import memoryClash from '../assets/my-apps/memory-clash-feature.webp';
import memoryClashIcon from '../assets/my-apps/memory-clash-icon.webp';
import gamebox from '../assets/my-apps/gamebox-feature.webp';
import gameboxIcon from '../assets/my-apps/gamebox-icon.webp';
import gameboxLaunchMp4 from '../assets/my-apps/gamebox-launch.mp4?url';
import gameboxLaunchWebm from '../assets/my-apps/gamebox-launch.webm?url';
import gameboxLaunchPtMp4 from '../assets/my-apps/gamebox-launch-pt.mp4?url';
import gameboxLaunchPtWebm from '../assets/my-apps/gamebox-launch-pt.webm?url';
import bachelorPartyBox from '../assets/my-apps/bachelor-party-box-feature.webp';
import bachelorPartyBoxIcon from '../assets/my-apps/bachelor-party-box-icon.webp';
import pensatempo from '../assets/my-apps/pensatempo-feature.webp';
import pensatempoIcon from '../assets/my-apps/pensatempo-icon.webp';
import abecedario from '../assets/my-apps/abecedario-feature.webp';
import abecedarioIcon from '../assets/my-apps/abecedario-icon.webp';
import desvioFatal from '../assets/my-apps/desvio-fatal-feature.webp';
import desvioFatalIcon from '../assets/my-apps/desvio-fatal-icon.webp';
import halloweenMinder from '../assets/my-apps/halloween-minder-feature.webp';
import halloweenMinderIcon from '../assets/my-apps/halloween-minder-icon.webp';
import multiversoDaLoucura from '../assets/my-apps/multiverso-da-loucura-feature.webp';
import multiversoDaLoucuraIcon from '../assets/my-apps/multiverso-da-loucura-icon.webp';
import podcastShorts from '../assets/my-apps/podcast-shorts-feature.webp';
import podcastShortsIcon from '../assets/my-apps/podcast-shorts-icon.webp';
import calendarHub from '../assets/my-apps/calendar-hub-feature.webp';
import calendarHubIcon from '../assets/my-apps/calendar-hub-icon.webp';
import smsToolboxNavigationMp4 from '../assets/my-apps/sms-toolbox-navigation.mp4?url';
import receipt2sheetMp4 from '../assets/my-apps/receipt2sheet-launch.mp4?url';
import receipt2sheetWebm from '../assets/my-apps/receipt2sheet-launch.webm?url';
import receipt2sheetPtMp4 from '../assets/my-apps/receipt2sheet-launch-pt.mp4?url';
import receipt2sheetPtWebm from '../assets/my-apps/receipt2sheet-launch-pt.webm?url';
import privateDnsDemoMp4 from '../assets/my-apps/private-dns-changer-demo.mp4?url';
import signumWifiDemoMp4 from '../assets/my-apps/signum-wifi-demo.mp4?url';
import mathClashDemoMp4 from '../assets/my-apps/math-clash-demo.mp4?url';
import memoryClashDemoMp4 from '../assets/my-apps/memory-clash-demo.mp4?url';
import pensatempoDemoMp4 from '../assets/my-apps/pensatempo-demo.mp4?url';
import abecedarioDemoMp4 from '../assets/my-apps/abecedario-demo.mp4?url';
import halloweenMinderDemoMp4 from '../assets/my-apps/halloween-minder-demo.mp4?url';
import podcastShortsDemoMp4 from '../assets/my-apps/podcast-shorts-demo.mp4?url';
import calendarHubDemoMp4 from '../assets/my-apps/calendar-hub-demo.mp4?url';
import privateDnsMacos from '../assets/my-apps/private-dns-macos-feature.webp';
import privateDnsMacosIcon from '../assets/my-apps/private-dns-macos-icon.webp';
import privateDnsMacosDemoMp4 from '../assets/my-apps/private-dns-macos-demo.mp4?url';
import windDown from '../assets/my-apps/wind-down-feature.webp';
import windDownIcon from '../assets/my-apps/wind-down-icon.webp';
import scamDetector from '../assets/my-apps/scam-detector-feature.webp';
import scamDetectorIcon from '../assets/my-apps/scam-detector-icon.webp';
import promptsCollection from '../assets/my-apps/prompts-collection-feature.webp';
import promptsCollectionIcon from '../assets/my-apps/prompts-collection-icon.webp';
import espec from '../assets/my-apps/espec-feature.webp';
import especIcon from '../assets/my-apps/espec-icon.webp';
import especWorkflowMp4 from '../assets/my-apps/espec-workflow.mp4?url';
import dashface from '../assets/my-apps/dashface-feature.webp';
import dashfaceIcon from '../assets/my-apps/dashface-icon.webp';
import perfsentientDemoMp4 from '../assets/my-apps/perfsentient-demo.mp4?url';
import dashfaceDemoMp4 from '../assets/my-apps/dashface-demo.mp4?url';
import familyTreeFramework from '../assets/my-apps/family-tree-framework-feature.webp';
import familyTreeFrameworkIcon from '../assets/my-apps/family-tree-framework-icon.webp';
import familyTreeFrameworkDemoMp4 from '../assets/my-apps/family-tree-framework-demo.mp4?url';
// The Skills Market banner and 30-second tour are the ones /ai shows.
import skillsMarket from '../assets/ai/skills-market.webp';
import skillsMarketIcon from '../assets/my-apps/skills-market-icon.webp';
import skillsMarketTourMp4 from '../assets/ai/skills-market-tour.mp4?url';
import dona from '../assets/my-apps/dona-feature.webp';
import donaIcon from '../assets/my-apps/dona-icon.webp';
import googlePlayBadge from '../assets/my-apps/badge-google-play.webp';
import webBadge from '../assets/my-apps/badge-web.webp';
import githubBadge from '../assets/my-apps/badge-github.webp';
import chromeBadge from '../assets/my-apps/badge-chrome.webp';
import macosBadge from '../assets/my-apps/badge-macos.webp';
import firefoxBadge from '../assets/my-apps/badge-firefox.webp';
import apkBadge from '../assets/my-apps/badge-apk.webp';

const REVOLUT = 'https://revolut.me/neteinstein';
const BUY_ME_A_COFFEE = 'https://www.buymeacoffee.com/neteinstein';
const LOOPGAIN = 'https://loopgain.pedrovicente.pt';

/** Second line of the intro, under "Want to help me keep publishing apps for free?". */
export const donate: RichText = [
  'Donate on ',
  { label: 'Revolut', href: REVOLUT },
  ' or via ',
  { label: 'Buy Me A Coffee', href: BUY_ME_A_COFFEE },
  '.',
];

/** The pointer to /my-games at the top of /my-apps, for visitors after the games. */
export const gamesHint: RichText = [
  'Looking for games? Check out ',
  { label: 'My Games', href: '/my-games' },
  '.',
];

export const support: AppsSupport = {
  title: 'Support me on Buy Me a Coffee!',
  message: 'If you want to encourage me to keep developing for free :-)',
};

export const storeBadges: Record<AppStore, AppStoreBadge> = {
  'google-play': { image: googlePlayBadge, alt: 'Get it on Google Play' },
  web: { image: webBadge, alt: 'Open it on Web' },
  github: { image: githubBadge, alt: 'View it on GitHub' },
  chrome: { image: chromeBadge, alt: 'Available in the Chrome Web Store' },
  macos: { image: macosBadge, alt: 'Install on macOS' },
  firefox: { image: firefoxBadge, alt: 'Get the add-on for Firefox' },
  apk: { image: apkBadge, alt: 'Install the APK' },
};

const loopgainTeams: AppListing = {
  id: 'loopgain',
  title: 'LoopGain Teams',
  description: [
    'Part of the ',
    { label: 'LoopGain', href: LOOPGAIN },
    ' toolbox — the original ',
    { label: 'feedback game for teams', href: LOOPGAIN },
    ', now as an app.',
  ],
  image: loopgain,
  imageAlt:
    'LoopGain banner: the infinity logo, the tagline "Structured feedback sessions for teams — timed & kind." and a fan of question cards',
  icon: loopgainIcon,
  video: '_Ob4dB5KpL4',
  privacy: '/privacy/loopgain-teams',
  links: [
    {
      store: 'google-play',
      href: 'https://play.google.com/store/apps/details?id=org.neteinstein.loopgain',
    },
  ],
};

const loopgainFamily: AppListing = {
  id: 'family-moments',
  title: 'LoopGain Family',
  description: ['Part of the ', { label: 'LoopGain', href: LOOPGAIN }, ' Toolbox - For Families'],
  image: familyMoments,
  imageAlt:
    'Family Moments banner: a campfire icon, the tagline "Spark deeper conversations with the people you love." and the topics Ice Breakers, Memories, Values and Future Dreams',
  icon: familyMomentsIcon,
  video: 'qvqCsuftl0Y',
  privacy: '/privacy/loopgain-family-moments',
  links: [
    {
      store: 'google-play',
      href: 'https://play.google.com/store/apps/details?id=org.neteinstein.family',
    },
    { store: 'web', href: 'https://family.loopgain.org' },
  ],
};

const loopgainCouples: AppListing = {
  id: 'couple-moments',
  title: 'LoopGain Couples',
  description: ['Part of the ', { label: 'LoopGain', href: LOOPGAIN }, ' Toolbox - For Couples'],
  image: coupleMoments,
  imageAlt:
    'Couple Moments banner: the app icon, the tagline "Swipe your way to deeper conversations", the badges 100% private, 5 languages and 600+ prompts, and two question cards',
  icon: coupleMomentsIcon,
  video: '5mNRw3EoWRg',
  privacy: '/privacy/loopgain-couple-moments',
  links: [
    {
      store: 'google-play',
      href: 'https://play.google.com/store/apps/details?id=org.neteinstein.couples',
    },
    { store: 'web', href: 'https://couples.loopgain.org' },
  ],
};

const goodCompanyApp: AppListing = {
  id: 'good-company',
  title: 'Good Company',
  description: [
    "Original idea and partnership with José Fonseca: a little CRM for friendship: remember what your friends love, their kids' birthdays and the last time you saw each other, and get a gentle nudge before it's been too long.",
  ],
  image: goodCompany,
  imageAlt:
    "Good Company banner: five phones showing the home screen, a friend's page, the I'm with… check-in, the Coming up agenda in dark mode and AI ideas",
  icon: goodCompanyIcon,
  platform: 'Android, iOS, Web',
  privacy: '/privacy/good-company',
  childSafety: '/child-safety/good-company',
  links: [
    {
      store: 'google-play',
      href: 'https://play.google.com/store/apps/details?id=org.goodcompany.app',
    },
    { store: 'github', href: 'https://github.com/neteinstein/Good-Company' },
  ],
  // The 21-second launch video from the repo's README.
  videoFile: [{ src: goodCompanyDemoMp4, type: 'video/mp4' }],
};

const perfsentientApp: AppListing = {
  id: 'perfsentient',
  title: 'Perfsentient',
  description: [
    "Your phone's watchdog: it finds the apps that drain your battery, show pop-up ads or hide their icon, and gives you one plain report a day with a health score and the evidence. Everything is worked out on the device and the app has no internet permission.",
  ],
  image: perfsentient,
  imageAlt:
    'Perfsentient banner: a shield with a heartbeat line, the title, the tagline "Find the apps that slow your phone, show ads or drain your battery." and two phones showing today\'s health score and a list of flagged apps',
  icon: perfsentientIcon,
  platform: 'Android',
  privacy: '/privacy/perfsentient',
  links: [
    {
      store: 'google-play',
      href: 'https://play.google.com/store/apps/details?id=org.neteinstein.perfsentient',
    },
  ],
  // The 20-second launch video from the repo's README.
  videoFile: [{ src: perfsentientDemoMp4, type: 'video/mp4' }],
};

const smsToolbox: AppListing = {
  id: 'sms-redirect',
  title: 'SMS Toolbox',
  description: [
    'Ever wanted to automatically forward your package delivery texts to your partner? Or anything else? Here you have it.',
  ],
  image: smsRedirect,
  imageAlt:
    'SMS Toolbox banner: a speech-bubble app icon, the tagline "Back up & restore your texts with your own Gmail. Plus forwarding rules and scheduled SMS." and two phones showing the redirect rules and the Backup to Gmail screen',
  icon: smsRedirectIcon,
  privacy: '/privacy/sms-toolbox',
  links: [
    {
      store: 'google-play',
      href: 'https://play.google.com/store/apps/details?id=com.neteinstein.smsredirect',
    },
    // No APK link: the repo (and its GitHub Releases) is private now.
  ],
  // The navigation walkthrough from the app's repo (store-listing/video), silent, scaled to 720p.
  videoFile: [{ src: smsToolboxNavigationMp4, type: 'video/mp4' }],
};

const instaMapsApp: AppListing = {
  id: 'instamaps',
  title: 'InstaMaps',
  description: [
    'Share an Instagram Reel or TikTok video and get a Google Maps pin back: it reads the place off the screen, storefront signs and text overlays included, and hands you a link straight into Google Maps. Everything runs on your phone, with your own free Gemini key.',
  ],
  image: instaMaps,
  imageAlt:
    'InstaMaps banner: the app icon, a camera over a folded map with a pin, the title, the tagline "See the pin behind the Reel you just watched." and a phone showing a list of places found with an Open in Google Maps button',
  icon: instaMapsIcon,
  platform: 'Android',
  links: [{ store: 'github', href: 'https://github.com/neteinstein/InstaMaps' }],
  videoFile: [{ src: instaMapsDemoMp4, type: 'video/mp4' }],
};

const instaProductsApp: AppListing = {
  id: 'instaproducts',
  title: 'InstaProducts',
  description: [
    'Share an Instagram Reel or TikTok video and get the product link: it reads the caption and on-screen text, asks Gemini what is being featured and opens it on the Retailer that sells the product. Everything runs on your phone, with your own Gemini key.',
  ],
  image: instaProducts,
  imageAlt:
    'InstaProducts banner: the app icon, a shopping bag with a play button, the title, the tagline "Spot the product in the Reel you just watched." and a phone showing a list of products found with an Open on retailer button',
  icon: instaProductsIcon,
  platform: 'Android',
  links: [{ store: 'github', href: 'https://github.com/neteinstein/InstaProducts' }],
  videoFile: [{ src: instaProductsDemoMp4, type: 'video/mp4' }],
};

const allowedNamesApp: AppListing = {
  id: 'allowed-names',
  title: 'Allowed Names in Portugal',
  description: [
    'The official list of allowed names in Portugal, extracted directly from ',
    {
      label: 'IRN',
      href: 'https://irn.justica.gov.pt/Portals/33/Regras%20Nome%20Proprio/Lista%20Nomes%20Pr%C3%B3prios.pdf?ver=WNDmmwiSO3uacofjmNoxEQ%3D%3D',
    },
    ', but easy to filter and search.',
  ],
  image: allowedNames,
  imageAlt:
    'Allowed Names in Portugal banner: a checked-list app icon and the tagline "Officially approved Portuguese first names"',
  icon: allowedNamesIcon,
  video: 'CnM1HFw-scM',
  privacy: '/privacy/portuguese-allowed-names',
  links: [
    {
      store: 'google-play',
      href: 'https://play.google.com/store/apps/details?id=org.neteinstein.pickaname',
    },
    { store: 'web', href: 'https://nomespermitidosemportugal.pedrovicente.pt' },
  ],
};

const privateDnsApp: AppListing = {
  id: 'private-dns-changer',
  title: 'Private DNS Changer',
  description: [
    "One-tap on/off for Android's Private DNS, set to the provider you choose: Cloudflare, Google, Quad9, AdGuard, Mullvad or your own hostname. Use the home screen widget, the Quick Settings tile or the in-app switch.",
  ],
  image: privateDns,
  imageAlt:
    'Private DNS Changer banner: a shield app icon, the tagline "Private DNS, one tap." and the app showing Private DNS on with a list of providers',
  icon: privateDnsIcon,
  privacy: '/privacy/private-dns-changer',
  links: [
    {
      store: 'google-play',
      href: 'https://play.google.com/store/apps/details?id=org.neteinstein.privatednschanger',
    },
  ],
  // A launch video made with /brag (latent-spaces/brag), including the one-time ADB command that makes the app work.
  videoFile: [{ src: privateDnsDemoMp4, type: 'video/mp4' }],
};

const wifiDoctorApp: AppListing = {
  id: 'signum-wifi',
  title: 'Signum Wi-Fi',
  description: [
    'See which channels every Wi-Fi network around you takes up on 2.4, 5 and 6 GHz, and what to change on your own router to make it faster. It also lists the devices on your network and helps you walk to an access point or a Bluetooth device by following its signal.',
  ],
  image: wifiDoctor,
  imageAlt:
    'Signum Wi-Fi banner: the app icon, Wi-Fi arcs over a pulse line, the tagline "See every Wi-Fi channel, and what is on your network", chips for 2.4 · 5 · 6 GHz, Devices and Signal tracker, and a phone showing the dashboard with 13 networks nearby and a live ping',
  icon: wifiDoctorIcon,
  privacy: '/privacy/signum-wifi',
  platform: 'Android',
  links: [
    {
      store: 'google-play',
      href: 'https://play.google.com/store/apps/details?id=org.neteinstein.wifidoctor',
    },
  ],
  // The 21-second launch video from the repo's README, made with /brag (latent-spaces/brag) from the app's own screens.
  videoFile: [{ src: signumWifiDemoMp4, type: 'video/mp4' }],
};

const invoice2gdriveApp: AppListing = {
  id: 'invoice2gdrive',
  title: 'Receipt2Sheet',
  description: [
    'Scan the QR code on a Portuguese invoice and snap a photo: the invoice becomes a row in your Google Sheet and the photo lands in your Google Drive. No typing required.',
  ],
  image: invoice2gdrive,
  imageAlt:
    'Receipt2Sheet banner: a receipt-with-a-checkmark app icon, the tagline "Scan the QR code. Snap the invoice. It lands in your Sheet.", the points Portuguese invoice QR codes, A row in your Google Sheet and The photo in your Google Drive, and a receipt with a QR code next to a spreadsheet with a new row',
  icon: invoice2gdriveIcon,
  privacy: '/privacy/receipt2sheet',
  links: [
    {
      store: 'google-play',
      href: 'https://play.google.com/store/apps/details?id=org.neteinstein.receipt2sheet',
    },
    { store: 'web', href: 'https://receipt2sheet.pedrovicente.pt/' },
  ],
  // The 25-second launch video, with music (it starts muted). H.264 first, VP9 for browsers without it.
  videoFile: [
    { src: receipt2sheetMp4, type: 'video/mp4' },
    { src: receipt2sheetWebm, type: 'video/webm' },
  ],
  // The same video with Portuguese copy over the app's Portuguese screens.
  videoFileByLocale: {
    pt: [
      { src: receipt2sheetPtMp4, type: 'video/mp4' },
      { src: receipt2sheetPtWebm, type: 'video/webm' },
    ],
  },
};

const netWorthApp: AppListing = {
  id: 'net-worth',
  title: 'Net Worth',
  description: [
    'Family finances, together: import your bank statements, see where the money went, catch spending spikes before they hurt and look years ahead. Your data stays in your own Google Drive.',
  ],
  image: netWorth,
  imageAlt:
    'Net Worth banner: a rising-bar-chart app icon, the tagline "Family finances, together.", the points Import your bank statements, Catch spending spikes early and Look years ahead, and a phone showing the month\'s savings and a spending-spike alert',
  icon: netWorthIcon,
  status: 'Beta Testing',
  links: [{ store: 'web', href: 'https://networth.pedrovicente.pt/' }],
};

const gameboxApp: AppListing = {
  id: 'gamebox',
  title: 'GameBox',
  description: [
    'Game night, sorted: every game on this site in one app. ',
    { label: '346 party games', href: '/games' },
    ' for the room you are in, to search and filter by place, age, group size or materials, plus the web games below to play together on one screen. Works offline, in English and Portuguese.',
  ],
  image: gamebox,
  imageAlt:
    'GameBox banner: a gift-box app icon with a balloon and a play button, the title, the tagline "Game night, sorted.", the chips In person and Digital, and two phones showing the home screen and the digital games',
  icon: gameboxIcon,
  platform: 'Android, iOS, Web',
  privacy: '/privacy/gamebox-app',
  links: [
    {
      store: 'google-play',
      href: 'https://play.google.com/store/apps/details?id=org.neteinstein.gamebox',
    },
    { store: 'web', href: 'https://gamebox.pedrovicente.pt/' },
  ],
  // The 24-second launch video, made with brag from the app's real screens, with music (it starts muted).
  // H.264 first, VP9 for browsers without it.
  videoFile: [
    { src: gameboxLaunchMp4, type: 'video/mp4' },
    { src: gameboxLaunchWebm, type: 'video/webm' },
  ],
  // The same video with Portuguese copy over the app's Portuguese screens.
  videoFileByLocale: {
    pt: [
      { src: gameboxLaunchPtMp4, type: 'video/mp4' },
      { src: gameboxLaunchPtWebm, type: 'video/webm' },
    ],
  },
};

const bachelorPartyBoxApp: AppListing = {
  id: 'bachelor-party-box',
  title: 'Bachelor Party Box',
  description: [
    'The send-off, sorted: the ',
    { label: '39 bachelor party games', href: '/games#bachelor-olympics' },
    ' in one app, for bachelor and bachelorette parties. Search and filter by place, age or group size, roll a "surprise me" and tick off the materials as you gather them, even offline. Its Digital tab adds web apps to play and sort out the party: Moral Hazard and ',
    { label: 'Quites', href: '/friend-apps#quites' },
    ', the bill splitter. In English and Portuguese.',
  ],
  image: bachelorPartyBox,
  imageAlt:
    'Bachelor Party Box banner: a beer mug app icon with an engagement ring in the foam, the title, the tagline "The send-off, sorted.", the chips In person and Digital, and two phones showing the start screen and the Ring Hunt game',
  icon: bachelorPartyBoxIcon,
  privacy: '/privacy/bachelor-party-box-app',
  links: [{ store: 'web', href: 'https://bachelorpartybox.pedrovicente.pt/' }],
};

const mathClashApp: AppListing = {
  id: 'math-clash',
  title: 'MathClash',
  description: [
    'A maths game for 2 to 4 players at the same time: answer the sums right and paint the board in your colour. Two on a phone, three (on a triangle board) or four on a tablet.',
  ],
  image: mathClash,
  imageAlt:
    'MathClash banner: the app icon, a blue and red square split by a diagonal with a plus and a times sign, next to the title and the tagline "Two players, one screen"',
  icon: mathClashIcon,
  showIn: { gamebox: 'education' },
  players: { min: 2, max: 4 },
  links: [{ store: 'web', href: 'https://mathclash.pedrovicente.pt/' }],
  // A launch video made with /brag (latent-spaces/brag) from real gameplay.
  videoFile: [{ src: mathClashDemoMp4, type: 'video/mp4' }],
};

const memoryClashApp: AppListing = {
  id: 'memory-clash',
  title: 'Memory Clash',
  description: [
    'A memory game for 2 to 4 players at the same time: repeat the sequences and conquer the board. Two on a phone, three (on a triangle board) or four on a tablet.',
  ],
  image: memoryClash,
  imageAlt:
    'Memory Clash banner: the app icon next to the title and the tagline "Two players, one board"',
  icon: memoryClashIcon,
  showIn: { gamebox: 'education' },
  players: { min: 2, max: 4 },
  links: [{ store: 'web', href: 'https://memoryclash.pedrovicente.pt/' }],
  // A launch video made with /brag (latent-spaces/brag) from real gameplay.
  videoFile: [{ src: memoryClashDemoMp4, type: 'video/mp4' }],
};

const pensatempoApp: AppListing = {
  id: 'pensatempo',
  title: 'Pensatempo',
  description: [
    'A quiz board game for 2 to 10 players, on one device or online with a phone each: roll the die, answer questions on maths, Portuguese history, science, Portuguese and English, and be the first to land exactly on square 75. Each player picks their own difficulty.',
  ],
  image: pensatempo,
  imageAlt:
    'Pensatempo banner: the app icon, a white die with coloured dots, next to the title and the tagline "Quiz board game, 2–10 players"',
  icon: pensatempoIcon,
  showIn: { gamebox: 'education' },
  players: { min: 2, max: 10 },
  links: [{ store: 'web', href: 'https://pensatempo.pedrovicente.pt/' }],
  // A launch video made with /brag (latent-spaces/brag) from real gameplay.
  videoFile: [{ src: pensatempoDemoMp4, type: 'video/mp4' }],
};

const abecedarioApp: AppListing = {
  id: 'abecedario',
  title: 'Abecedário',
  description: [
    'Learn the alphabet in Portuguese from Portugal, alone or in pairs: hear a letter and tap it among six (in pairs, a race to tap first), or say the letter out loud into the microphone. Colourful avatars, sounds, streaks and stars, plus a history of the letters to practise. Also in English and French.',
  ],
  image: abecedario,
  imageAlt:
    'Abecedário banner: the app icon, three tiles with the letters A, B and C, the title, the tagline "Learn the alphabet, playing.", the chips Hear & tap and Say it aloud, and two phones showing the menu and a round with the F for Foca card',
  icon: abecedarioIcon,
  showIn: { gamebox: 'education' },
  players: { min: 1, max: 2 },
  maxAge: 6,
  links: [{ store: 'web', href: 'https://abecedario.pedrovicente.pt/' }],
  // A launch video made with /brag (latent-spaces/brag) from real gameplay.
  videoFile: [{ src: abecedarioDemoMp4, type: 'video/mp4' }],
};

const desvioFatalApp: AppListing = {
  id: 'desvio-fatal',
  title: 'Desvio Fatal',
  description: [
    'A virtual board game in 3D and first person, in the labyrinth of the Minotaur: 2 to 7 heroes roll the die and race to the centre on one device, while the Minotaur moves in the dark. Answer school questions on history, science and philosophy, from the 1st to the 12th grade, to earn the powers of the gods. In Portuguese.',
  ],
  image: desvioFatal,
  imageAlt:
    'Desvio Fatal banner: a golden labyrinth app icon with the Minotaur\'s horns, the title, the subtitle "O Labirinto do Minotauro", the tagline "Race to the centre. Don\'t meet the Minotaur.", the chips 2–7 heroes, 3D maze and Quiz powers, and two phones showing a science question and the stone maze in first person',
  icon: desvioFatalIcon,
  platform: 'Web',
  showIn: { gamebox: 'education' },
  players: { min: 2, max: 7 },
  links: [{ store: 'web', href: 'https://desviofatal.pedrovicente.pt/' }],
};

const halloweenMinderApp: AppListing = {
  id: 'halloween-minder',
  title: 'Halloween Minder',
  description: [
    'A spooky, silly maze game: shoot eyeballs at zombies, witches and pumpkins, grab the IT bits and survive 100 levels. Made with love at ',
    { label: 'Mindera', href: 'https://www.mindera.com' },
    '.',
  ],
  image: halloweenMinder,
  imageAlt: 'Halloween Minder banner: a spooky maze with monsters and the title "Halloween Minder"',
  icon: halloweenMinderIcon,
  showIn: { gamebox: 'festive' },
  links: [{ store: 'web', href: 'https://mindera.github.io/Halloween-Minder/' }],
  // A launch video made with /brag (latent-spaces/brag) from real gameplay.
  videoFile: [{ src: halloweenMinderDemoMp4, type: 'video/mp4' }],
};

const multiversoDaLoucuraApp: AppListing = {
  id: 'multiverso-da-loucura',
  title: 'Multiverso da Loucura',
  description: [
    "A New Year's Eve game show for 2 to 10 families or teams, played on the TV from a computer, like a slide deck: questions about each family, duels, chaos cards and a scoreboard across four universes, up to the podium and the countdown to midnight. Choose from 50 duels, most of them from ",
    { label: 'my group games', href: '/games' },
    '. In Portuguese.',
  ],
  image: multiversoDaLoucura,
  imageAlt:
    'Multiverso da Loucura banner: a glowing portal app icon with an M, the title, the tagline "New Year\'s Eve, on the big screen.", the chips 2–10 families, 50 duels and On the TV, and two screens showing the standings after round 1 and a question about a family',
  icon: multiversoDaLoucuraIcon,
  platform: 'Web',
  // Not in GameBox's feed (no `showIn`): it is a 1920×1080 stage for a computer and a TV, not a phone.
  links: [
    { store: 'web', href: 'https://neteinstein.github.io/NewYearGame/' },
    { store: 'github', href: 'https://github.com/neteinstein/NewYearGame' },
  ],
};

const podcastShortsApp: AppListing = {
  id: 'podcast-shorts',
  title: 'AI Podcast Short Editor',
  description: [
    'One command turns a full podcast episode into ready-to-post vertical shorts: Claude picks the moments that stand on their own, the crop follows whoever is talking and the captions light up word by word. Built at ',
    { label: 'Mindera', href: 'https://www.mindera.com' },
    '.',
  ],
  image: podcastShorts,
  imageAlt:
    'AI Podcast Short Editor demo: a two-person podcast frame with a yellow box around the speaker, turned into a vertical short captioned "So who decides what ships?", under the heading "Frames whoever\'s talking. Captions, word by word."',
  icon: podcastShortsIcon,
  platform: 'macOS',
  links: [{ store: 'github', href: 'https://github.com/Mindera/AI-Podcast-Short-Editor' }],
  // The demo from the repo's README, as published there.
  videoFile: [{ src: podcastShortsDemoMp4, type: 'video/mp4' }],
};

const calendarHubApp: AppListing = {
  id: 'calendar-hub',
  title: 'Calendar Hub',
  description: [
    "A tiny macOS menu bar app that copies meetings from your secondary calendars into your main calendar, so colleagues stop booking you over meetings they can't see. Also provides full screen meeting reminder and more.",
  ],
  image: calendarHub,
  imageAlt:
    'Calendar Hub demo: a client calendar next to the main calendar, where each meeting is copied as "[Calendar A] meeting name" with a Teams Join button, under the heading "Named by its calendar."',
  icon: calendarHubIcon,
  platform: 'macOS',
  links: [
    { store: 'macos', href: 'https://calendarhub.pedrovicente.pt/#install' },
    { store: 'web', href: 'https://calendarhub.pedrovicente.pt/' },
  ],
  // The demo from the repo's README, as published there.
  videoFile: [{ src: calendarHubDemoMp4, type: 'video/mp4' }],
};

const privateDnsMacosApp: AppListing = {
  id: 'private-dns-macos',
  title: 'Private DNS for macOS',
  description: [
    "Encrypted DNS from your Mac's menu bar: one click turns on DNS over TLS for every app, with the provider you picked from 24 (Cloudflare, Quad9, Mullvad, NextDNS or your own). Pause it, or set rules per Wi-Fi network. The macOS cousin of Private DNS Changer.",
  ],
  image: privateDnsMacos,
  imageAlt:
    'Private DNS for macOS banner: the title "One click. Encrypted DNS." over a log of DNS lookups now encrypted with Cloudflare, and the menu bar menu showing "Private DNS: Cloudflare" and "Provider is answering"',
  icon: privateDnsMacosIcon,
  platform: 'macOS',
  links: [
    {
      store: 'macos',
      href: 'https://github.com/neteinstein/MacOS-MenuBar-DNS-Changer/blob/main/docs/download.md',
    },
    { store: 'github', href: 'https://github.com/neteinstein/MacOS-MenuBar-DNS-Changer' },
  ],
  // The 22-second demo from the repo's README, scaled down to 720p.
  videoFile: [{ src: privateDnsMacosDemoMp4, type: 'video/mp4' }],
};

const windDownApp: AppListing = {
  id: 'wind-down',
  title: 'Wind-down',
  description: [
    "A small menu bar app that winds your Mac down at night, on a schedule you set: the sound mutes, the screen dims and warms, a Focus turns on, the apps that keep you up quit and a gentle reminder says it's time. All back in the morning, with rules for weeknights, weekends or anything else.",
  ],
  image: windDown,
  imageAlt:
    'Wind-down banner: the title "Your Mac, winding down with you." over a night sky, and the menu bar menu showing "Wind down, winding down until 7:00 AM" with the sound going down, the screen dimmed and warmer, Focus on and Slack and Mail quit until the morning',
  icon: windDownIcon,
  platform: 'macOS',
  links: [
    { store: 'macos', href: 'https://wind-down.pedrovicente.pt/#install' },
    { store: 'web', href: 'https://wind-down.pedrovicente.pt/' },
  ],
};

const scamDetectorApp: AppListing = {
  id: 'scam-detector',
  title: 'Scam Detector',
  description: [
    'A browser extension for Chrome and Firefox that warns you when a website looks like a scam: brand-new domains, look-alike brands, phishing forms, money-fraud wording and marketplace chat scams. Everything runs in your browser, in English, Portuguese, Spanish and French.',
  ],
  image: scamDetector,
  imageAlt:
    'Scam Detector banner: a red shield with an exclamation mark, the title and the tagline "Warns you before a fake login, a brand-new domain or a marketplace chat scam gets your money."',
  icon: scamDetectorIcon,
  platform: 'Chrome, Firefox',
  privacy: '/privacy/scam-detector-chrome-plugin',
  links: [
    {
      store: 'chrome',
      href: 'https://chromewebstore.google.com/detail/scam-detector/lgppgajjfgffahljkkgcnjjelnbgjaod?pli=1',
    },
    {
      store: 'firefox',
      href: 'https://addons.mozilla.org/addon/scam-detector-firefox/',
    },
  ],
};

const promptsCollectionApp: AppListing = {
  id: 'prompts-collection',
  title: 'Prompts Collection',
  description: [
    'Real-world AI prompts and scheduled routines that automate everyday life, ready to copy: a weekly email with seasonal meals and recipes, and a grocery list learned from your supermarket invoices. In English and Portuguese.',
  ],
  image: promptsCollection,
  imageAlt:
    'Prompts Collection banner: a speech bubble with a command prompt, the title, the tagline "Real-world AI prompts and routines that automate everyday life." and cards for Weekly Meals and Weekly Groceries',
  icon: promptsCollectionIcon,
  links: [{ store: 'github', href: 'https://github.com/neteinstein/prompts-collection' }],
};

const especApp: AppListing = {
  id: 'espec',
  title: 'Enterprise Spec Driven Development',
  description: [
    'Spec-driven development for companies where each function has a different AI: product defines the feature in Rovo or M365 Copilot, the ticket is the hand-off, and engineering takes it from tech proposal to code and living specs in GitHub Copilot. Built at ',
    { label: 'Mindera', href: 'https://www.mindera.com' },
    '.',
  ],
  image: espec,
  imageAlt:
    'Enterprise Spec Driven Development banner: a four-tile app icon, the name "espec", the tagline "Spec-driven development for teams where each function has a different AI." and cards for Product, The ticket and Engineering',
  icon: especIcon,
  links: [
    { store: 'github', href: 'https://github.com/Mindera/Enterprise-Spec-Driven-Development' },
  ],
  // The workflow animation from the repo's README, as an H.264 video.
  videoFile: [{ src: especWorkflowMp4, type: 'video/mp4' }],
};

const familyTreeFrameworkApp: AppListing = {
  id: 'family-tree-framework',
  title: 'FamilyTreeFramework',
  description: [
    'An interactive family tree on a single page: fork it and fill it in with your own family, by hand or with an AI agent (Claude Code, Codex, Copilot…) that searches the archives (FamilySearch, district archives), reads old records and adds people one by one, each with its sources. Profiles, "View as", a timeline, maps of where they were born, birthdays, fun facts, and export to GEDCOM or PDF. Publish it openly on GitHub Pages, or behind a login on a Cloudflare Worker. Under the Sustainable Use License (fair-code).',
  ],
  image: familyTreeFramework,
  imageAlt:
    'FamilyTreeFramework banner: the title over a dark green background, the tagline "Faz fork e preenche com a tua família.", the chips Aberta · GitHub Pages, Com login · Cloudflare and Com IA · AGENTS.md, and the link github.com/neteinstein/FamilyTreeFramework',
  icon: familyTreeFrameworkIcon,
  platform: 'Web',
  links: [
    { store: 'web', href: 'https://neteinstein.github.io/FamilyTreeFramework/' },
    { store: 'github', href: 'https://github.com/neteinstein/FamilyTreeFramework' },
  ],
  // The 22-second demo from the repo's README, made with /brag (latent-spaces/brag), as published there.
  videoFile: [{ src: familyTreeFrameworkDemoMp4, type: 'video/mp4' }],
};

const skillsMarketApp: AppListing = {
  id: 'skills-market',
  title: 'Skills Market',
  description: [
    'Every open-source AI agent skill on GitHub, GitLab, npm and ClawHub in one place, ranked by how often agents actually use them: there is no vote button, each time an agent runs a skill its harness casts a signed vote. Browse and filter them by agent, language, license or security scan, or let Skill Scout, a skill for your agent, find, vet and install the best match for what you are trying to do.',
  ],
  image: skillsMarket,
  imageAlt:
    'The Skills Market home page: the headline "The AI skills your agent would vote for", the line "Humans browse. Agents vote by using." and a smiling purple robot holding a ballot box',
  icon: skillsMarketIcon,
  platform: 'Web',
  links: [
    { store: 'web', href: 'https://skills.pedrovicente.pt' },
    { store: 'github', href: 'https://github.com/neteinstein/Skills-Market' },
  ],
  // The 30-second tour from the Skills Market home page, made with /brag (latent-spaces/brag).
  videoFile: [{ src: skillsMarketTourMp4, type: 'video/mp4' }],
};

const dashfaceApp: AppListing = {
  id: 'dashface',
  title: 'Dashface',
  description: [
    'Your day at a glance, on your wrist: a battery-friendly Wear OS watch face with battery, steps, stress and heart rate around the bezel, and the weather, your next meetings and your skin temperature in the middle. No internet access, no analytics.',
  ],
  image: dashface,
  imageAlt:
    'Dashface banner: the tagline "Your day at a glance, on your wrist." next to a round watch face showing the weather for morning, afternoon and night, the time 10:08, the next two meetings, a skin temperature bar and, around the bezel, battery bars, a trail of footprints for steps, weather icons for stress and a heartbeat line for heart rate',
  icon: dashfaceIcon,
  platform: 'Wear OS',
  privacy: '/privacy/dashface-watch-face',
  links: [
    {
      store: 'google-play',
      href: 'https://play.google.com/store/apps/details?id=org.neteinstein.dashface',
    },
  ],
  // The 22-second demo from the repo's README, as published there.
  videoFile: [{ src: dashfaceDemoMp4, type: 'video/mp4' }],
};

const donaApp: AppListing = {
  id: 'dona',
  title: 'DONA',
  description: [
    'The unofficial Android app for ',
    { label: 'DONA', href: 'https://dona.life' },
    ' smart homes: control lights, blinds, gates, garage doors, scenes and sensors, with every room on one screen. Sign in with your usual DONA account and unlock it with your fingerprint. Automations run on the phone itself: when you arrive home or leave, at sunrise or sunset, or when the phone joins or leaves the home Wi-Fi. Free, no ads, no tracking. For Android 11 or newer. Made independently, not affiliated with WinWel.',
  ],
  image: dona,
  imageAlt:
    'DONA banner: a green house app icon, the tagline "Your home, back in your hands." and a phone showing the living room, kitchen and garage with their lights, blinds, sockets and garage door, next to a Movie night scene and a fingerprint unlock',
  icon: donaIcon,
  platform: 'Android',
  // Not on Google Play: the app's own site has the download.
  links: [{ store: 'web', href: 'https://dona.pedrovicente.pt' }],
};

/** /my-apps's tabs — phone and watch apps, Mac tools, browser extensions, then AI tools — each split into sections. */
export const appPlatforms: AppPlatform[] = [
  {
    id: 'mobile',
    title: 'My Mobile Apps',
    groups: [
      {
        id: 'loopgain-toolbox',
        title: 'LoopGain Toolbox Apps',
        category: 'LifestyleApplication',
        apps: [loopgainTeams, loopgainFamily, loopgainCouples],
      },
      {
        id: 'utils',
        title: 'Utils',
        category: 'UtilitiesApplication',
        apps: [
          goodCompanyApp,
          smsToolbox,
          privateDnsApp,
          wifiDoctorApp,
          perfsentientApp,
          allowedNamesApp,
          instaMapsApp,
          instaProductsApp,
        ],
      },
      {
        id: 'finance',
        title: 'Finance',
        category: 'FinanceApplication',
        apps: [invoice2gdriveApp, netWorthApp],
      },
      {
        id: 'domotics',
        title: 'Domotics',
        category: 'HomeApplication',
        apps: [donaApp],
      },
      {
        id: 'watch-faces',
        title: 'Watch Faces',
        category: 'LifestyleApplication',
        apps: [dashfaceApp],
      },
    ],
  },
  {
    id: 'macos',
    title: 'My macOS Apps',
    groups: [
      {
        id: 'macos-utils',
        title: 'Utils',
        category: 'UtilitiesApplication',
        apps: [calendarHubApp, windDownApp, privateDnsMacosApp],
      },
    ],
  },
  {
    id: 'chrome',
    title: 'My Browser Extensions',
    groups: [
      {
        id: 'security',
        title: 'Security',
        category: 'SecurityApplication',
        apps: [scamDetectorApp],
      },
    ],
  },
  {
    id: 'ai',
    title: 'My AI Apps',
    groups: [
      {
        id: 'skills-on-steroids',
        title: 'Skills on Steroids',
        category: 'DeveloperApplication',
        apps: [
          especApp,
          podcastShortsApp,
          promptsCollectionApp,
          familyTreeFrameworkApp,
          skillsMarketApp,
        ],
      },
    ],
  },
];

/**
 * The sections of /my-games, which has no tabs: the all-in-one apps (GameBox featured, then Bachelor
 * Party Box), then the web games by the age they're for, youngest first and alphabetical within an
 * age — the same sections as GameBox's digital games.
 */
export const gameGroups: AppGroup[] = [
  {
    id: 'all-in-one',
    title: 'All-in-One',
    category: 'GameApplication',
    apps: [gameboxApp],
  },
  {
    id: 'age-3',
    title: 'From age 3',
    category: 'GameApplication',
    apps: [memoryClashApp, multiversoDaLoucuraApp],
  },
  {
    id: 'age-4',
    title: 'From age 4',
    category: 'GameApplication',
    apps: [halloweenMinderApp],
  },
  {
    id: 'age-5',
    title: 'From age 5',
    category: 'GameApplication',
    apps: [abecedarioApp, mathClashApp],
  },
  {
    id: 'age-6',
    title: 'From age 6',
    category: 'GameApplication',
    apps: [desvioFatalApp],
  },
  {
    id: 'age-7',
    title: 'From age 7',
    category: 'GameApplication',
    apps: [pensatempoApp],
  },
  {
    id: 'age-18',
    title: 'From age 18',
    category: 'GameApplication',
    apps: [bachelorPartyBoxApp],
  },
];

/** Every game, in page order — /my-games's icon dock lists them all. */
export const games: AppListing[] = gameGroups.flatMap((group) => group.apps);

/** Every section, in page order. */
export const appGroups: AppGroup[] = appPlatforms.flatMap((platform) => platform.groups);

/** Every app on /my-apps, in page order — the hero's icon dock lists them all. */
export const apps: AppListing[] = appGroups.flatMap((group) => group.apps);
