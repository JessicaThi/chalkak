/* Dessins des leçons (SVG). Seul endroit où vivent les couleurs des dessins. */
const C = { encre: '#1d2748', rouge: '#e2573b', peau: '#f3c7a6', blanc: '#ffffff', soleil: '#ffe3a1', bleu1: '#e4eef7', bleu2: '#cfdeec', bleu3: '#8fb0d0', vert1: '#e5f1ea', vert2: '#cde2d5', vert3: '#74ab8b', violet1: '#ece8f6', violet2: '#d9d1ec', violet3: '#a797cf' };
const H = 270;
const svg = (dedans) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 ${H}" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${dedans}</svg>`;
const decor = (ciel, sol) => `<rect width="360" height="${H}" fill="${ciel}"/><rect y="${H - 34}" width="360" height="34" fill="${sol}"/>`;
const tete = `<circle cx="7" cy="-21" r="14" fill="${C.peau}"/><path d="M-9-21a16 16 0 0 1 30-7q-13 2-18 9z" fill="${C.encre}"/>`;
const court = (x, y) => `<g transform="translate(${x} ${y})"><g fill="none" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"><path d="M0 4L-20 14L-30 32M0 4L20 18L34 8" stroke="${C.rouge}" stroke-width="9"/><path d="M-8 34L-26 54L-48 50M-8 34L12 50L4 74" stroke="${C.encre}"/><path d="M0 0L-8 34" stroke="${C.rouge}" stroke-width="15"/></g>${tete}</g>`;
const debout = (x, y) => `<g transform="translate(${x} ${y})"><g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M0 34L-8 74M0 34L9 74" stroke="${C.encre}" stroke-width="12"/><path d="M0 4L-18 22L-14 40" stroke="${C.rouge}" stroke-width="9"/><path d="M0 4L20 20L32 4" stroke="${C.rouge}" stroke-width="9"/><path d="M0 0V34" stroke="${C.rouge}" stroke-width="15"/></g>${tete}</g>`;
const avion = (x, y, k, passager) => `<g transform="translate(${x} ${y}) rotate(-12) scale(${k})"><path d="M-78 6Q-66-14-40-14H54Q84-12 88 4Q80 18 54 18H-54Q-72 16-78 6z" fill="${C.blanc}"/><path d="M-70-6L-92-46H-72L-38-12zM-6 6L-44 50H-20L30 8z" fill="${C.bleu3}"/>${passager ? `<circle cx="60" cy="-1" r="9" fill="${C.peau}"/><path d="M51-3a9 9 0 0 1 18 0z" fill="${C.encre}"/>` : ''}</g>`;
const bus = (x) => `<g transform="translate(${x} ${H - 118})"><rect width="190" height="80" rx="10" fill="${C.vert3}"/><g fill="${C.vert1}"><rect x="14" y="14" width="36" height="28" rx="3"/><rect x="58" y="14" width="36" height="28" rx="3"/><rect x="102" y="14" width="36" height="28" rx="3"/></g><circle cx="42" cy="82" r="14" fill="${C.encre}"/><circle cx="148" cy="82" r="14" fill="${C.encre}"/></g>`;
const tel = (x, y, r, eteint) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-18" y="-31" width="36" height="62" rx="6" fill="${C.encre}"/><rect x="-14" y="-24" width="28" height="44" rx="2" fill="${eteint ? C.violet3 : C.blanc}"/>${eteint ? `<rect x="-9" y="-7" width="18" height="10" rx="2" fill="none" stroke="${C.blanc}" stroke-width="2"/><rect x="-7" y="-5" width="3" height="6" fill="${C.blanc}"/>` : ''}</g>`;
const soleil = (x, y) => `<circle cx="${x}" cy="${y}" r="30" fill="${C.soleil}"/>`;
const SCENES = {
  avion: svg(decor(C.bleu1, C.bleu2) + soleil(70, 62) + avion(236, 106, 0.78) + court(96, H - 108) + `<rect x="34" y="${H - 76}" width="27" height="36" rx="4" fill="${C.bleu3}"/>`),
  vol: svg(decor(C.bleu1, C.bleu2) + soleil(300, 54) + avion(176, 124, 1, true)),
  tel: svg(decor(C.bleu1, C.bleu2) + court(120, H - 108) + tel(258, H - 70, 24)),
  bus: svg(decor(C.vert1, C.vert2) + bus(224) + court(106, H - 108)),
  eteint: svg(decor(C.violet1, C.violet2) + debout(150, H - 108) + `<g transform="translate(0 0)">${tel(216, H - 116, 12, true)}</g>`),
  porte: svg(decor(C.violet1, C.violet2) + `<rect x="72" y="${H - 158}" width="84" height="124" fill="${C.blanc}"/><path d="M156 ${H - 158}l34 16v108h-34z" fill="${C.violet3}"/><circle cx="181" cy="${H - 86}" r="4" fill="${C.encre}"/>` + court(258, H - 108)),
};
