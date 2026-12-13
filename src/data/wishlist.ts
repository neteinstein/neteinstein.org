/**
 * /wishlist content: gift ideas for each of us, one section per person. The
 * hero copy lives in `src/content/pages/wishlist.mdx`. New to this site: the
 * Google Sites original had no wishlist.
 *
 * Each gift's first link is the listing it was wished for (usually an
 * Amazon.es product, kept as shared so the list it came from still knows); the others
 * are shops that sell the same thing, or a search for something similar when
 * nobody else does. `price` is what that first listing asked, rounded, when
 * the gift was added. Photos come from the maker or a shop selling it; gifts
 * without one show an emoji instead.
 */
import type { WishlistPerson } from './types';

import pedroFace from '../assets/wishlist/faces/pedro.svg';
import mariaFace from '../assets/wishlist/faces/maria.svg';
// The boys, drawn for the home page's "Who am I?" (oldest first).
import guiFace from '../assets/home/kids/kid-1.svg';
import simaoFace from '../assets/home/kids/kid-2.svg';
import benjiFace from '../assets/home/kids/kid-3.svg';

import achBrito from '../assets/wishlist/ach-brito-lavanda.webp';
import brennenstuhl from '../assets/wishlist/brennenstuhl-premium-line.webp';
import danishEndurance from '../assets/wishlist/danish-endurance-socks.webp';
import diaryOfACeo from '../assets/wishlist/diary-of-a-ceo.webp';
import jupitearth from '../assets/wishlist/jupitearth-bear-crayons.webp';
import lexibook from '../assets/wishlist/lexibook-planetarium.webp';
import monopoly from '../assets/wishlist/monopoly-cheaters.webp';
import partyAndCo from '../assets/wishlist/party-co-family.webp';
import prixton from '../assets/wishlist/prixton-tempo.webp';
import subbuteo from '../assets/wishlist/subbuteo-champions-league.webp';
import tapo from '../assets/wishlist/tapo-t300.webp';
import ugreen from '../assets/wishlist/ugreen-finetrack-g.webp';
import unoFlip from '../assets/wishlist/uno-flip.webp';
import wahu from '../assets/wishlist/wahu-phlat-ball.webp';

/** A Worten search, for gifts no other shop sells under the same name. */
const similarOnWorten = (query: string) => ({
  label: 'Similar on Worten',
  href: `https://www.worten.pt/search?query=${encodeURIComponent(query)}`,
});

export const people: WishlistPerson[] = [
  {
    id: 'pedro',
    name: 'Pedro',
    face: pedroFace,
    gifts: [
      {
        title: 'FineTrack G (4-pack)',
        brand: 'UGREEN',
        description: 'Rechargeable Bluetooth trackers for Google Find Hub, for Android.',
        price: 27,
        image: ugreen,
        imageAlt: 'Four dark grey UGREEN tracker tags, each with a key ring',
        links: [
          {
            label: 'Amazon',
            href: 'https://www.amazon.es/-/pt/gp/aw/d/B0FG7MXDH6/ref=ox_sc_saved_title_1?smid=AXZ3JQ1GVFPIF&psc=1',
          },
          {
            label: 'UGREEN store',
            href: 'https://eu.ugreen.com/en-pt/collections/ugreen-smart-finder-series',
          },
        ],
      },
      {
        title: 'Long Distance Running Socks (3-pack)',
        brand: 'Danish Endurance',
        description: 'Padded, anti-blister running socks, made in Portugal.',
        price: 30,
        image: danishEndurance,
        imageAlt: 'Three white quarter-length running socks',
        links: [
          {
            label: 'Amazon',
            href: 'https://www.amazon.es/-/pt/gp/aw/d/B084NWKRNF/ref=ox_sc_saved_title_3?smid=A8MYVM6X8B3P5&psc=1',
          },
          {
            label: 'Danish Endurance',
            href: 'https://danishendurance.com/products/long-distance-running-socks',
          },
          {
            label: 'Boozt',
            href: 'https://www.boozt.com/eu/en/danish-endurance/long-distance-running-socks-3-pack_27339482',
          },
        ],
      },
      {
        title: 'Lavanda Eau de Cologne 200 ml',
        brand: 'Ach. Brito',
        description: 'The classic Portuguese lavender cologne, in a vintage glass bottle.',
        price: 30,
        image: achBrito,
        imageAlt: 'A green glass bottle of Lavanda cologne with a cork-coloured cap',
        links: [
          {
            label: 'Amazon',
            href: 'https://www.amazon.es/-/pt/gp/aw/d/B006Y2LHW8/ref=ox_sc_saved_title_8?smid=A3287ZFHNLNL12&psc=1',
          },
          {
            label: 'Ach. Brito',
            href: 'https://achbrito.com/en/products/lavanda-eau-de-cologne-200ml',
          },
          {
            label: 'A Vida Portuguesa',
            href: 'https://www.avidaportuguesa.com/en/store/lavender-cologne-lavanda-ach-brito',
          },
        ],
      },
      {
        title: 'T300 Smart Water Leak Sensor (2-pack)',
        brand: 'Tapo',
        description: 'Water leak sensors with a 90 dB alarm. They need a Tapo hub.',
        price: 37,
        image: tapo,
        imageAlt: 'A white, rounded Tapo water leak sensor',
        links: [
          {
            label: 'Amazon',
            href: 'https://www.amazon.es/-/pt/gp/aw/d/B0F5HWYG5H/ref=ox_sc_saved_title_9?smid=A1AT7YVPFBWXBL&psc=1',
          },
          {
            label: 'Worten (1 unit)',
            href: 'https://www.worten.pt/produtos/sensor-inteligente-de-portas-e-janelas-tp-link-tapo-t300-1-unidade-mrkean-4897098682364',
          },
          {
            label: 'Globaldata (1 unit)',
            href: 'https://www.globaldata.pt/sensor-inteligente-tp-link-tapo-t300-vazamento-agua-tapot300',
          },
        ],
      },
      {
        title: 'Premium-Line 10-Way Power Strip',
        brand: 'Brennenstuhl',
        description: 'Ten sockets with a switch and a 3 m cable, made in Germany.',
        price: 15,
        image: brennenstuhl,
        imageAlt: 'A long black power strip with ten sockets and a lit switch',
        links: [
          {
            label: 'Amazon',
            href: 'https://www.amazon.es/-/pt/gp/aw/d/B00HQ51KX8/ref=ox_sc_saved_title_10?smid=A1AT7YVPFBWXBL&psc=1',
          },
          {
            label: 'Brennenstuhl',
            href: 'https://www.brennenstuhl.com/en-DE/products/extension-leads/premium-line-extension-lead-10-way-black-3m-h05vv-f-3g1.5',
          },
        ],
      },
      {
        title: 'The Diary of a CEO',
        brand: 'Steven Bartlett',
        description: 'The 33 laws of business and life, from the host of the podcast.',
        price: 14,
        image: diaryOfACeo,
        imageAlt: 'The black and gold cover of The Diary of a CEO',
        links: [
          {
            label: 'Amazon',
            href: 'https://www.amazon.es/-/pt/dp/1529146526/?coliid=I2X79OVGDKNHK1&colid=3F3SV7F7LGIQ3&psc=1&ref_=list_c_wl_gv_dp_ii',
          },
          { label: 'Fnac', href: 'https://www.fnac.pt/Diary-of-a-ceo-Steven-Bartlett/a11248500' },
        ],
      },
      {
        title: 'Any book from my to-read list',
        brand: 'Goodreads',
        description: 'Pick any book on my Goodreads "Want to Read" shelf.',
        price: 15,
        emoji: '📚',
        links: [
          {
            label: 'Goodreads',
            href: 'https://www.goodreads.com/review/list/8177117-pedro-vicente?shelf=to-read',
          },
        ],
      },
      {
        title: 'Electric Wine Bottle Opener Set',
        brand: 'EBUYFIRE',
        description: 'A rechargeable corkscrew with a foil cutter, a pourer and a vacuum stopper.',
        price: 14,
        emoji: '🍷',
        links: [
          {
            label: 'Amazon',
            href: 'https://www.amazon.es/-/pt/dp/B09HH4CXT5/?coliid=I1KPT7OHH1UU9C&colid=DF07CRB5LCGG&psc=1&ref_=list_c_wl_gv_dp_ii',
          },
          similarOnWorten('saca-rolhas elétrico'),
        ],
      },
      {
        title: 'FG 500 SW Floating Polarised Fishing Sunglasses',
        brand: 'Caperlan',
        description: 'Polarised sunglasses that float if they fall in the water.',
        price: 25,
        emoji: '🎣',
        links: [
          {
            label: 'Decathlon',
            href: 'https://www.decathlon.pt/p/oculos-de-pesca-flutuantes-com-lentes-polarizadas-fg-500-sw/336028/c231m8872855',
          },
        ],
      },
      {
        title: 'Polarised Sunglasses, Black and Ice Blue (Regular)',
        brand: 'Hawkers',
        description: 'Unisex polarised sunglasses with a black frame and ice-blue lenses.',
        price: 19,
        emoji: '🕶️',
        links: [
          {
            label: 'Decathlon',
            href: 'https://www.decathlon.pt/p/mp/oculos-de-sol-para-homens-e-mulheres-polarizado-em-azul-de-gelo-preto-regular/68e4506a-8296-48e3-bb7c-9670dc4df57e/c5c1c148',
          },
        ],
      },
    ],
  },
  {
    id: 'maria',
    name: 'Maria',
    face: mariaFace,
    gifts: [
      {
        title: 'Meyer Lemon Seeds (35)',
        description: 'Seeds for a dwarf lemon tree, indoors or outdoors.',
        price: 15,
        emoji: '🍋',
        links: [
          {
            label: 'Amazon',
            href: 'https://www.amazon.es/-/pt/dp/B0DGV32LKS/?coliid=INF3OO2WO969M&colid=H5D9NRV5G52H&psc=0&ref_=list_c_wl_gv_dp_ii',
          },
        ],
      },
      {
        title: 'Smart Mug Tempo',
        brand: 'Prixton',
        description: 'Keeps coffee at the temperature you choose, for up to an hour and a half.',
        price: 70,
        image: prixton,
        imageAlt: 'A black smart mug sitting on its charging coaster',
        links: [
          {
            label: 'Amazon',
            href: 'https://www.amazon.es/-/pt/dp/B0FH2P4BR5/?coliid=IXDW33AZ09SHL&colid=H5D9NRV5G52H&psc=1',
          },
          { label: 'Prixton', href: 'https://prixton.com/product/smart-mug-tempo/' },
          {
            label: 'PcComponentes',
            href: 'https://www.pccomponentes.pt/prixton-smart-mug-tempo-display-led-temperatura-personalizavel-bateria-de-15h-ipx6-300ml',
          },
          {
            label: 'MediaMarkt',
            href: 'https://www.mediamarkt.es/es/product/_taza-inteligente-tempo-prixton-negro-159802307.html',
          },
        ],
      },
      {
        title: 'Stainless Steel Cookie Press',
        description: 'A biscuit gun with 20 shape discs, for butter cookies.',
        price: 13,
        emoji: '🍪',
        links: [
          {
            label: 'Amazon',
            href: 'https://www.amazon.es/dp/B01L1KKHFU/?coliid=I2RH6E6AYMRX2A&colid=1KG9K1ZXMBFK4&psc=0&ref_=list_c_wl_gv_dp_it',
          },
          similarOnWorten('pistola de bolachas'),
        ],
      },
      {
        title: 'Bundt Cake Pan',
        brand: 'Nordic Ware',
        description: 'A cast-aluminium mould for a sculpted bundt cake. Any design will do.',
        price: 55,
        emoji: '🍰',
        links: [
          {
            label: 'María Lunarillos',
            href: 'https://www.marialunarillos.com/nordic-ware.html',
          },
          { label: 'Nordic Ware', href: 'https://www.nordicware.com/bundt/' },
        ],
      },
    ],
  },
  {
    id: 'gui',
    name: 'Gui',
    face: guiFace,
    gifts: [
      {
        title: 'Party & Co Family',
        brand: 'Diset',
        description:
          'A team board game of questions, drawing and mime, from 8 years old (Spanish edition).',
        price: 30,
        image: partyAndCo,
        imageAlt: 'The colourful Party & Co Family box',
        links: [
          {
            label: 'Amazon',
            href: 'https://www.amazon.es/-/pt/dp/B06ZYMHRQ4/?coliid=IIW72MC2ZZSP3&colid=2OITMSM2P17KX&psc=1&ref_=list_c_wl_ys_dp_ii',
          },
          {
            label: 'Worten',
            href: 'https://www.worten.pt/produtos/jogo-de-tabuleiro-diset-party-and-co-family-mrkean-8410446101186',
          },
          {
            label: 'Worten (Portuguese edition)',
            href: 'https://www.worten.pt/produtos/jogo-de-tabuleiro-diset-party-and-co-family-idade-minima-8-mrkean-8410446101193',
          },
        ],
      },
      {
        title: 'Subbuteo Champions League',
        brand: 'Megableu',
        description: 'Flick-to-kick table football: 22 players, two goals, a ball and a pitch.',
        price: 46,
        image: subbuteo,
        imageAlt: 'The Subbuteo Champions League box, with two footballers going for the ball',
        links: [
          {
            label: 'Amazon',
            href: 'https://www.amazon.es/-/pt/dp/B08V955GB4/?coliid=I2ZIEVRVK2PCV7&colid=2OITMSM2P17KX&psc=1&ref_=list_c_wl_gv_dp_ii',
          },
          {
            label: 'Worten',
            href: 'https://www.worten.pt/produtos/jogo-de-mesa-megableu-subbuteo-champions-league-edition-mrkean-3760046783240',
          },
        ],
      },
      {
        title: 'Mini Table Football',
        brand: 'EACHHAHA',
        description: 'A tabletop football game for two, with six balls.',
        price: 17,
        emoji: '⚽',
        links: [
          {
            label: 'Amazon',
            href: 'https://www.amazon.es/-/pt/dp/B0D9Q4G85J/?coliid=I13FBY3TJR13K8&colid=2SKTEPTQZ5HU8&psc=1',
          },
          similarOnWorten('matraquilhos de mesa'),
        ],
      },
      {
        title: 'Talking Planetarium Projector 360°',
        brand: 'Lexibook',
        description:
          'Projects the night sky and 24 pictures on the ceiling, and tells about the constellations (English and Spanish).',
        price: 40,
        image: lexibook,
        imageAlt: 'A black planetarium projector with a star-map dome on a white stand',
        links: [
          {
            label: 'Worten',
            href: 'https://www.worten.pt/produtos/projetor-falante-de-planetario-360deg-incl-24-imagens-projectadas-mapa-de-constelacoes-e-folheto-educativo-ingles-espanhol-mrkean-3380743093390',
          },
        ],
      },
    ],
  },
  {
    id: 'simao',
    name: 'Simão',
    face: simaoFace,
    gifts: [
      {
        title: 'Phlat Ball Classic',
        brand: 'Wahu',
        description: 'Throw it flat like a flying disc and it pops into a ball in the air.',
        price: 14,
        image: wahu,
        imageAlt: 'A red Phlat Ball in its blue and yellow box',
        links: [
          {
            label: 'Amazon',
            href: 'https://www.amazon.es/-/pt/dp/B09NWFCLRV/?th=1',
          },
          similarOnWorten('phlat ball'),
        ],
      },
    ],
  },
  {
    id: 'benji',
    name: 'Benji',
    face: benjiFace,
    gifts: [
      {
        title: 'Monopoly Tramposo',
        brand: 'Hasbro',
        description: 'The Monopoly where cheating is part of the game (Spanish edition).',
        price: 25,
        image: monopoly,
        imageAlt: 'The box of the cheaters edition of Monopoly, with Mr. Monopoly in handcuffs',
        links: [
          {
            label: 'Amazon',
            href: 'https://www.amazon.es/-/pt/dp/B07DD9CQ4T/?coliid=I3W3YFB5IWRUAV&colid=2OITMSM2P17KX&psc=0',
          },
          {
            label: 'Fnac (Portuguese edition)',
            href: 'https://www.fnac.pt/Monopoly-Cheater-Edicao-Batoteiros-Hasbro-Jogos-de-Sociedade-Jogo-de-Tabuleiro/a5588692',
          },
          {
            label: 'El Corte Inglés (Portuguese edition)',
            href: 'https://www.elcorteingles.pt/brinquedos/A27760628-jogo-monopoly-cheater-edicao-batoteiros/',
          },
        ],
      },
      {
        title: 'UNO Flip!',
        brand: 'Mattel',
        description: 'UNO with double-sided cards: one flip and the whole game changes.',
        price: 10,
        image: unoFlip,
        imageAlt: 'The purple UNO Flip! card game box',
        links: [
          {
            label: 'Amazon',
            href: 'https://www.amazon.es/-/pt/dp/B07JKB2H59/?coliid=I3LK3KYWGP8F3R&colid=2SKTEPTQZ5HU8&psc=1',
          },
          {
            label: 'Worten',
            href: 'https://www.worten.pt/produtos/jogo-de-cartas-mattel-uno-flip-idade-minima-7-anos-dificuldade-baixa-mrkean-0887961751062',
          },
        ],
      },
      {
        title: 'LCD Writing Tablet (12")',
        brand: 'SERUW',
        description: 'A colourful doodle board that wipes clean at the press of a button.',
        price: 12,
        emoji: '✏️',
        links: [
          {
            label: 'Amazon',
            href: 'https://www.amazon.es/-/pt/dp/B0916G7GQ4/?coliid=I2V4Y7FYKZ2UAM&colid=2SKTEPTQZ5HU8&psc=1',
          },
          similarOnWorten('quadro de escrita lcd'),
        ],
      },
      {
        title: 'Twist-Up Bear Crayons (24)',
        brand: 'JUPITEARTH',
        description:
          'Silky, washable twist-up crayons in a bear bucket, with stickers and a brush.',
        price: 13,
        image: jupitearth,
        imageAlt:
          'A white bucket of 24 twist-up crayons with a bear on the lid and a rainbow drawing',
        links: [
          {
            label: 'Amazon',
            href: 'https://www.amazon.es/-/pt/dp/B0CSK7M8H5/?psc=1&th=1',
          },
        ],
      },
    ],
  },
];
