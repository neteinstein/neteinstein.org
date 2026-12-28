import * as k from '../kit.mjs';

const { C, CAST, person, table, chair, label, arc, line, cup, raw } = k;

/** A frying pan seen from the side, handle to the right. */
const pan = (x, y, color = C.dark) =>
  raw(
    `<ellipse cx="${x}" cy="${y}" rx="62" ry="16" fill="${color}"/><rect x="${x + 58}" y="${y - 6}" width="86" height="11" rx="5" fill="${color}"/><ellipse cx="${x}" cy="${y - 5}" rx="52" ry="11" fill="${C.ink}" opacity="0.5"/>`,
  );

/** A paper fish, nose to the left. */
const fish = (x, y, rotate = 0) =>
  raw(
    `<g transform="rotate(${rotate} ${x} ${y})"><path d="M${x - 40} ${y} Q${x - 10} ${y - 20} ${x + 20} ${y} Q${x - 10} ${y + 20} ${x - 40} ${y} Z" fill="${C.white}" stroke="${C.grey}" stroke-width="3"/><path d="M${x + 20} ${y} l24 -14 v28 Z" fill="${C.white}" stroke="${C.grey}" stroke-width="3"/><circle cx="${x - 26}" cy="${y - 3}" r="3" fill="${C.ink}"/></g>`,
  );

/** A stick-on present bow. */
const bow = (x, y, color = C.red, r = 13) =>
  raw(
    `<circle cx="${x}" cy="${y}" r="${r * 0.45}" fill="${color}"/><ellipse cx="${x - r * 0.8}" cy="${y - r * 0.4}" rx="${r * 0.6}" ry="${r * 0.42}" fill="${color}" transform="rotate(-25 ${x} ${y})"/><ellipse cx="${x + r * 0.8}" cy="${y - r * 0.4}" rx="${r * 0.6}" ry="${r * 0.42}" fill="${color}" transform="rotate(25 ${x} ${y})"/><ellipse cx="${x - r * 0.7}" cy="${y + r * 0.5}" rx="${r * 0.5}" ry="${r * 0.38}" fill="${color}" transform="rotate(25 ${x} ${y})"/><ellipse cx="${x + r * 0.7}" cy="${y + r * 0.5}" rx="${r * 0.5}" ry="${r * 0.38}" fill="${color}" transform="rotate(-25 ${x} ${y})"/>`,
  );

/** Puffs of breath or flour, blowing to the right. */
const puff = (x, y, count = 4, color = C.grey) =>
  raw(
    Array.from(
      { length: count },
      (_, i) =>
        `<circle cx="${x + i * 26}" cy="${y + (i % 2 ? 9 : -9)}" r="${7 + i * 2}" fill="${color}" opacity="${0.5 - i * 0.07}"/>`,
    ).join(''),
  );

/** A player face down on their hands, feet to the right — plank, press-up, wheelbarrow. */
const plank = (x, y, { shirt = C.teal, skin = k.SKIN.light, flip = false, lift = 0 } = {}) => {
  const d = flip ? -1 : 1;
  const hip = x + d * 110;
  return raw(
    `<g>
<path d="M${x} ${y - 52 - lift} L${hip} ${y - 64 - lift} L${hip} ${y - 28 - lift} L${x} ${y - 24 - lift} Z" fill="${shirt}"/>
<circle cx="${x - d * 26}" cy="${y - 54 - lift}" r="30" fill="${skin}"/>
<circle cx="${x - d * 38}" cy="${y - 58 - lift}" r="3.5" fill="${C.ink}"/>
<path d="M${x - d * 44} ${y - 46 - lift} q${d * 8} 7 ${d * 16} 1" stroke="${C.mouth}" stroke-width="3.5" fill="none" stroke-linecap="round"/>
<path d="M${x} ${y - 44 - lift} L${x + d * 6} ${y}" stroke="${skin}" stroke-width="13" stroke-linecap="round"/>
<path d="M${hip} ${y - 48 - lift} L${hip + d * 96} ${y - 10}" stroke="${shirt}" stroke-width="20" stroke-linecap="round"/>
<path d="M${hip + d * 96} ${y - 10} L${hip + d * 128} ${y}" stroke="${C.dark}" stroke-width="12" stroke-linecap="round"/>
</g>`,
  );
};

export default {
  'race-to-100': () =>
    k.scene(
      table(150, 880),
      person({
        ...CAST[3],
        x: 300,
        sit: true,
        ground: 640,
        left: [340, 470],
        right: 'down',
        mouth: 'open',
      }),
      person({
        ...CAST[1],
        x: 740,
        sit: true,
        ground: 640,
        left: [700, 465],
        right: [800, 465],
        mouth: 'smile',
      }),
      k.paper(420, 440, { w: 92, h: 66, lines: 2 }),
      label('1 2 3 …', 420, 448, { size: 24, color: C.ink }),
      line(338, 468, 392, 432, { color: C.blue, width: 7 }),
      k.die(700, 452, 40, 4),
      k.die(760, 452, 40, 4),
      k.chatBubble(760, 180, 'double — pen!', { w: 290, h: 64, size: 26 }),
      arc(700, 430, 470, 420, { bend: -90 }),
    ),

  'turn-around-without-spilling': () =>
    k.scene(
      person({
        ...CAST[5],
        x: 400,
        sit: true,
        ground: 688,
        left: [330, 520],
        right: [470, 440],
        mouth: 'open',
      }),
      cup(470, 452, { color: C.red }),
      raw(`<ellipse cx="470" cy="420" rx="16" ry="5" fill="${C.blue}"/>`),
      arc(300, 540, 640, 540, { bend: -180 }),
      person({ ...CAST[0], x: 790, scale: 0.9, left: [740, 470], right: 'hip', mouth: 'smile' }),
      cup(740, 480, { color: C.green }),
      label('360°, not a drop', 512, 160, { size: 36 }),
    ),

  'stand-up-cup-challenge': () =>
    k.scene(
      raw(`<rect x="110" y="650" width="340" height="14" rx="7" fill="${C.grey}" opacity="0.6"/>`),
      person({
        ...CAST[2],
        x: 280,
        sit: true,
        ground: 688,
        left: [210, 660],
        right: [350, 660],
        mouth: 'open',
      }),
      cup(280, 404, { color: C.red, down: true }),
      arc(380, 520, 680, 420, { bend: -120 }),
      person({ ...CAST[4], x: 780, left: 'out', right: 'out', mouth: 'smile' }),
      cup(780, 410, { color: C.red, down: true }),
      label('no hands on the cup', 512, 160, { size: 34 }),
    ),

  'flashback-faceoff': () =>
    k.scene(
      table(90, 940, 470),
      raw(
        [2015, 2016, 2017, 2018]
          .map((year, i) => {
            const x = 220 + i * 160;
            return `<rect x="${x}" y="408" width="150" height="56" rx="6" fill="${C.white}" stroke="${C.grey}" stroke-width="3"/><text x="${x + 75}" y="444" font-family="Inter, Arial, sans-serif" font-weight="700" font-size="26" fill="${C.ink}" text-anchor="middle">${year}</text>`;
          })
          .join(''),
      ),
      k.card(295, 360, { w: 60, h: 46, fill: C.sky, rotate: -6 }),
      k.card(615, 362, { w: 60, h: 46, fill: C.yellow, rotate: 7 }),
      k.card(455, 352, { w: 60, h: 46, fill: C.pink, rotate: -3 }),
      person({ ...CAST[0], x: 130, ground: 700, left: [280, 392], right: 'hip', mouth: 'open' }),
      person({ ...CAST[6], x: 900, ground: 700, left: [760, 392], right: 'hip', mouth: 'smile' }),
      label('which year?', 512, 170, { size: 38 }),
    ),

  'human-christmas-tree': () =>
    k.scene(
      person({ ...CAST[1], x: 512, left: 'out', right: 'out', mouth: 'open' }),
      cup(512, 400, { color: C.red, down: true }),
      cup(512, 356, { color: C.green, down: true }),
      cup(404, 492, { color: C.red, down: true, w: 32, h: 38 }),
      cup(620, 492, { color: C.green, down: true, w: 32, h: 38 }),
      cup(448, 470, { color: C.yellow, down: true, w: 32, h: 38 }),
      cup(576, 470, { color: C.red, down: true, w: 32, h: 38 }),
      person({ ...CAST[3], x: 210, left: [330, 430], right: 'down', mouth: 'smile' }),
      cup(330, 440, { color: C.green, w: 32, h: 38 }),
      person({ ...CAST[7], x: 820, left: [700, 430], right: 'down', mouth: 'smile' }),
      cup(700, 440, { color: C.red, w: 32, h: 38 }),
      k.cupStack(930, 660, 9, { color: C.red }),
      label('most cups wins', 512, 150, { size: 34 }),
    ),

  'cup-knockdown': () =>
    k.scene(
      ...[
        [150, 660, C.red],
        [280, 684, C.green],
        [420, 666, C.red],
        [700, 684, C.green],
        [860, 662, C.red],
      ].map(([x, y, color]) => cup(x, y, { color, w: 34, h: 40 })),
      raw(
        `<path d="M520 672 l34 -10 l6 20 l-34 10 Z" fill="${C.green}" opacity="0.8"/><path d="M596 676 l30 -8" stroke="${C.green}" stroke-width="5"/>`,
      ),
      person({ ...CAST[0], x: 330, left: [470, 470], right: [250, 520], mouth: 'open' }),
      raw(
        `<rect x="455" y="452" width="210" height="22" rx="11" fill="${C.blue}" transform="rotate(16 455 452)"/>`,
      ),
      arc(640, 500, 540, 650, { bend: 60 }),
      person({ ...CAST[5], x: 800, scale: 0.92, left: [700, 480], right: 'up', mouth: 'open' }),
      raw(
        `<rect x="610" y="462" width="190" height="20" rx="10" fill="${C.purple}" transform="rotate(-12 610 462)"/>`,
      ),
      label('noodles only', 512, 160, { size: 34 }),
    ),

  'gift-wrap-challenge': () =>
    k.scene(
      chair(260, 606, -1),
      person({
        ...CAST[4],
        x: 260,
        sit: true,
        ground: 606,
        left: 'hip',
        right: 'hip',
        mouth: 'open',
      }),
      raw(
        `<path d="M330 672 L930 660 L930 696 L330 692 Z" fill="${C.green}" opacity="0.75"/><path d="M430 668 v26 M560 665 v28 M690 663 v30 M820 661 v32" stroke="${C.white}" stroke-width="4" opacity="0.8"/>`,
      ),
      k.roll(360, 690, { color: C.red, r: 18, h: 44 }),
      raw(
        `<path d="M300 660 l30 14 l-30 14" stroke="${C.ink}" stroke-width="7" fill="none" stroke-linecap="round"/>`,
      ),
      arc(360, 620, 880, 620, { bend: -70 }),
      label('feet only, hands on the seat', 560, 180, { size: 32 }),
    ),

  'christmas-touchdown': () =>
    k.scene(
      k.tapeLine(620, 980, 676),
      plank(300, 690, { shirt: C.purple, skin: k.SKIN.tan }),
      person({ ...CAST[2], x: 600, left: [520, 620], right: [540, 660], mouth: 'open' }),
      cup(540, 690, { color: C.red }),
      arc(560, 640, 760, 650, { bend: -70 }),
      label('push the cup over the line', 512, 170, { size: 32 }),
    ),

  'bow-blaster': () =>
    k.scene(
      person({ ...CAST[3], x: 300, left: [430, 400], right: 'hip', mouth: 'open' }),
      bow(272, 470, C.green),
      bow(318, 520, C.yellow),
      raw(
        `<path d="M425 392 q70 -16 128 26 q-66 10 -128 -26 Z" fill="${C.white}" stroke="${C.grey}" stroke-width="3"/>`,
      ),
      person({ ...CAST[6], x: 740, left: 'hip', right: [620, 430], mouth: 'open' }),
      bow(716, 466, C.red),
      bow(766, 508, C.purple),
      raw(
        `<path d="M624 424 q-70 -14 -126 30 q68 8 126 -30 Z" fill="${C.white}" stroke="${C.grey}" stroke-width="3"/>`,
      ),
      bow(520, 648, C.red, 15),
      bow(610, 672, C.green, 15),
      arc(460, 430, 690, 460, { bend: -60, head: false }),
      label('towels only', 512, 160, { size: 34 }),
    ),

  'dont-drop-your-cup': () =>
    k.scene(
      person({ ...CAST[0], x: 230, left: 'hip', right: [390, 390], mouth: 'open' }),
      cup(230, 404, { color: C.red, down: true }),
      person({ ...CAST[5], x: 512, left: 'up', right: 'up', mouth: 'open' }),
      cup(512, 404, { color: C.green, down: true }),
      person({ ...CAST[7], x: 800, left: [650, 400], right: 'hip', mouth: 'smile' }),
      cup(800, 404, { color: C.yellow, down: true }),
      cup(600, 690, { color: C.purple, down: true, w: 32, h: 38 }),
      arc(400, 380, 500, 372, { bend: -46 }),
      label('never touch your own', 512, 160, { size: 34 }),
    ),

  'blow-the-fish-to-the-pan': () =>
    k.scene(
      plank(250, 690, { shirt: C.teal, skin: k.SKIN.dark }),
      puff(290, 630, 4),
      fish(470, 648, -6),
      arc(500, 620, 760, 630, { bend: -70 }),
      pan(790, 674),
      k.plate(200, 690, { w: 76 }),
      label('no hands', 512, 170, { size: 36 }),
    ),

  'card-in-the-flour': () =>
    k.scene(
      table(180, 850),
      raw(
        `<rect x="330" y="430" width="360" height="48" rx="8" fill="${C.steel}"/><path d="M360 430 q150 -96 300 0 Z" fill="${C.white}" stroke="${C.grey}" stroke-width="3"/>`,
      ),
      k.card(510, 352, { w: 50, h: 70, text: 'A' }),
      raw(
        `<rect x="640" y="356" width="130" height="9" rx="4" fill="${C.steel}" transform="rotate(28 640 356)"/><rect x="742" y="404" width="46" height="16" rx="6" fill="${C.wood}" transform="rotate(28 742 404)"/>`,
      ),
      person({ ...CAST[1], x: 830, ground: 700, left: [660, 350], right: 'hip', mouth: 'open' }),
      person({ ...CAST[2], x: 210, ground: 700, left: 'hip', right: 'hip', mouth: 'open' }),
      label('drop it, fetch it with your mouth', 512, 170, { size: 30 }),
    ),

  'mouthful-of-flour': () =>
    k.scene(
      person({ ...CAST[3], x: 300, left: 'hip', right: 'hip', mouth: 'open' }),
      raw(
        `<ellipse cx="268" cy="452" rx="15" ry="13" fill="${C.cheek}" opacity="0.85"/><ellipse cx="334" cy="452" rx="15" ry="13" fill="${C.cheek}" opacity="0.85"/>`,
      ),
      puff(352, 452, 5),
      person({ ...CAST[6], x: 760, left: 'hip', right: 'hip', mouth: 'open' }),
      raw(
        `<ellipse cx="728" cy="452" rx="15" ry="13" fill="${C.cheek}" opacity="0.85"/><ellipse cx="794" cy="452" rx="15" ry="13" fill="${C.cheek}" opacity="0.85"/>`,
      ),
      raw(
        `<circle cx="600" cy="500" r="9" fill="${C.grey}" opacity="0.45"/><circle cx="650" cy="540" r="7" fill="${C.grey}" opacity="0.4"/><circle cx="560" cy="560" r="6" fill="${C.grey}" opacity="0.35"/>`,
      ),
      k.chatBubble(512, 170, "don't laugh", { w: 260, h: 64, size: 28 }),
    ),

  'bottle-on-a-straw': () =>
    k.scene(
      table(240, 880),
      k.bottle(646, 470, { color: C.blue, h: 104 }),
      raw(`<rect x="632" y="356" width="28" height="12" rx="4" fill="${C.teal}"/>`),
      person({ ...CAST[0], x: 330, ground: 700, left: 'hip', right: 'hip', mouth: 'open' }),
      k.straw(372, 452, 598, 392, C.pink),
      raw(
        `<path d="M598 392 q22 -6 26 10 q-12 10 -22 2" stroke="${C.pink}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
      ),
      arc(700, 400, 700, 320, { bend: -30 }),
      label('hands behind your back', 560, 170, { size: 32 }),
    ),

  'keep-the-paper-up': () =>
    k.scene(
      raw(
        `<rect x="0" y="0" width="250" height="${k.GROUND}" fill="${C.grey}" opacity="0.4"/><rect x="246" y="0" width="8" height="${k.GROUND}" fill="${C.grey}"/>`,
      ),
      k.paper(170, 420, { w: 118, h: 158, lines: 0 }),
      person({ ...CAST[4], x: 450, left: 'hip', right: 'hip', mouth: 'open' }),
      puff(262, 432, 4),
      k.clock(820, 250, 46),
      label('breath only', 580, 170, { size: 34 }),
    ),

  'in-out-or-belt': () =>
    k.scene(
      raw(
        `<ellipse cx="512" cy="636" rx="330" ry="86" fill="none" stroke="${C.grey}" stroke-width="3" stroke-dasharray="6 10"/>`,
      ),
      ...Array.from({ length: 14 }, (_, i) => {
        const a = (i / 14) * Math.PI * 2;
        return cup(512 + Math.cos(a) * 330, 636 + Math.sin(a) * 86, {
          color: C.red,
          w: 26,
          h: 32,
          down: true,
        });
      }),
      person({
        ...CAST[2],
        x: 380,
        ground: 622,
        scale: 0.9,
        left: 'up',
        right: 'out',
        mouth: 'open',
      }),
      person({
        ...CAST[5],
        x: 660,
        ground: 700,
        scale: 0.9,
        left: 'out',
        right: 'up',
        mouth: 'open',
      }),
      arc(420, 520, 620, 520, { bend: -80, head: false }),
      label('IN', 300, 300, { size: 46, color: C.teal }),
      label('OUT', 740, 300, { size: 46, color: C.coral }),
    ),

  'partner-acrobatics-levels': () =>
    k.scene(
      raw(
        `<rect x="230" y="652" width="560" height="22" rx="11" fill="${C.purple}" opacity="0.35"/>`,
      ),
      person({
        ...CAST[0],
        x: 392,
        ground: 664,
        left: [500, 466],
        right: [288, 486],
        mouth: 'open',
      }),
      person({
        ...CAST[7],
        x: 632,
        ground: 664,
        flip: true,
        left: [524, 466],
        right: [736, 486],
        mouth: 'open',
      }),
      raw(
        `<path d="M500 466 L524 466" stroke="${C.ink}" stroke-width="11" stroke-linecap="round"/>`,
      ),
      label('LV. 3', 512, 190, { size: 48, color: C.coral }),
      label('back to back, down and up', 512, 250, { size: 28 }),
    ),

  'stomp-the-can': () =>
    k.outdoor(
      person({ ...CAST[3], x: 330, blindfold: true, left: 'out', right: 'out', mouth: 'open' }),
      person({ ...CAST[6], x: 740, blindfold: true, left: 'out', right: 'front', mouth: 'open' }),
      raw(
        `<path d="M500 690 l12 -34 l46 0 l12 34 Z" fill="${C.steel}"/><rect x="498" y="682" width="76" height="10" rx="4" fill="${C.grey}"/>`,
      ),
      arc(700, 600, 580, 668, { bend: 50 }),
      label('first to flatten it', 512, 160, { size: 36 }),
    ),

  'shoe-as-far-as-possible': () =>
    k.outdoor(
      k.rope(
        [
          [140, 648],
          [520, 642],
          [900, 650],
        ],
        { color: C.white, width: 9 },
      ),
      plank(330, 690, { shirt: C.pink, skin: k.SKIN.light }),
      k.shoe(254, 672, C.dark, -8),
      arc(300, 620, 230, 650, { bend: -40 }),
      person({ ...CAST[0], x: 790, left: 'hip', right: 'out', mouth: 'open' }),
      person({ ...CAST[4], x: 920, scale: 0.9, left: 'hip', right: 'hip', mouth: 'smile' }),
      label('as far as you can, then back', 512, 160, { size: 32 }),
    ),

  'dont-let-the-pole-fall': () =>
    k.scene(
      raw(
        `<rect x="110" y="668" width="330" height="20" rx="10" fill="${C.purple}" opacity="0.3"/><rect x="584" y="668" width="330" height="20" rx="10" fill="${C.purple}" opacity="0.3"/>`,
      ),
      plank(250, 668, { shirt: C.teal, skin: k.SKIN.tan }),
      plank(774, 668, { shirt: C.yellow, skin: k.SKIN.dark, flip: true }),
      raw(`<rect x="505" y="420" width="14" height="248" rx="6" fill="${C.wood}"/>`),
      raw(`<rect x="498" y="660" width="28" height="12" rx="5" fill="${C.dark}"/>`),
      line(290, 646, 500, 620, { color: k.SKIN.tan, width: 12 }),
      line(734, 646, 524, 620, { color: k.SKIN.dark, width: 12 }),
      label('one hand each, keep it up', 512, 180, { size: 32 }),
    ),
};
