// Rig karakter sitkom kartun. Satuan = piksel close-up: telapak kaki di y=0, ke atas negatif, tinggi total ±2200.
// Karakter digambar menghadap kanan (3/4); hadap=-1 mencerminkannya. Semua bentuk vektor, jadi tajam di wide maupun close-up.
export const G = '#0d0b0b';                       // warna garis
export const KEPALA_Y = -1740, LEHER_Y = -1300, PINGGUL_Y = -730;
const TAU = Math.PI * 2;
let bayang = null;                                 // bila terisi: bentuk digambar polos dengan warna ini (bayangan rambut di dahi)
let L = 5;                                         // tebal garis aktif (satuan rig), diatur per kamera oleh gambarKarakter

const P = (c, d, fill, lw = 1, stroke = G) => { const p = d instanceof Path2D ? d : new Path2D(d); if (bayang) { if (fill) { c.fillStyle = bayang; c.fill(p); } return p; } if (fill) { c.fillStyle = fill; c.fill(p); } if (lw) { c.lineWidth = L * lw; c.strokeStyle = stroke; c.stroke(p); } return p; };
const garis = (c, d, lw = 1, warna = G) => P(c, d, null, lw, warna);
const elips = (x, y, rx, ry, r = 0) => { const p = new Path2D(); p.ellipse(x, y, rx, ry, r, 0, TAU); return p; };
export function gelap(hex, k = .78) { if (hex.length === 4) hex = '#' + [...hex.slice(1)].map(h => h + h).join(''); const n = parseInt(hex.slice(1), 16), f = Array.isArray(k) ? k : [k, k, k]; return '#' + [n >> 16, n >> 8 & 255, n & 255].map((v, i) => Math.round(v * f[i]).toString(16).padStart(2, '0')).join(''); }

// ---------- ekspresi: alis [dy, miring], kelopak 0..1, pupil, mulut diam ----------
export const EKSPRESI = {
  netral:  { alis: [0, 0], kelopak: 0, pupil: 1, mulut: 'datar' },
  senyum:  { alis: [-8, 0], kelopak: 0, pupil: 1, mulut: 'senyum' },
  licik:   { alis: [6, .13], kelopak: .34, pupil: 1, mulut: 'miring' },
  sebal:   { alis: [14, .03], kelopak: .42, pupil: 1, mulut: 'cemberut' },
  marah:   { alis: [22, .3], kelopak: .16, pupil: 1, mulut: 'cemberut' },
  kaget:   { alis: [-40, -.08], kelopak: 0, pupil: .42, mulut: 'ngilu' },
  bingung: { alis: [-14, -.16], kelopak: 0, pupil: .85, mulut: 'gelombang' },
  nyengir: { alis: [-10, -.04], kelopak: 0, pupil: 1, mulut: 'E' },
};

// ---------- mulut. Pusat (0,0), lebar ±290 ----------
const GELAP = '#3d0714', LIDAH = '#a83f68', GIGI = '#e9e8e4';
const MULUT = {
  datar: c => garis(c, 'M-85 6 C-30 0 40 0 95 -8', 1.1),
  senyum: c => { garis(c, 'M-110 -18 C-50 44 60 44 122 -30', 1.2); garis(c, 'M108 -44 C124 -38 132 -26 132 -14', .8); },
  miring: c => { garis(c, 'M-95 16 C-20 32 70 16 118 -34', 1.2); garis(c, 'M104 -50 C122 -44 130 -32 130 -18', .8); },
  cemberut: c => garis(c, 'M-100 28 C-45 -22 45 -26 108 18', 1.2),
  gelombang: c => garis(c, 'M-100 8 C-62 -24 -34 28 0 4 C32 -20 58 26 102 -6', 1.2),
  M: c => garis(c, 'M-78 4 C-28 12 36 10 88 -6', 1.6),
  A: c => { const p = new Path2D('M-142 -52 C-60 -66 70 -76 150 -86 C160 40 92 122 0 126 C-92 124 -146 50 -142 -52 Z'); c.save(); c.clip(p); P(c, p, GELAP, 0); P(c, elips(0, 116, 104, 66), LIDAH, 0); P(c, 'M-160 -90 L170 -120 L160 -36 C70 -20 -60 -14 -150 -6 Z', GIGI, .7); c.restore(); P(c, p, null, 1.5); },
  I: c => { const p = new Path2D('M-112 -14 C-40 -34 60 -44 122 -50 C126 14 60 46 -10 48 C-74 48 -112 26 -112 -14 Z'); c.save(); c.clip(p); P(c, p, GELAP, 0); P(c, 'M-130 -50 L140 -80 L140 -22 C50 -8 -50 0 -130 6 Z', GIGI, .7); c.restore(); P(c, p, null, 1.5); },
  E: c => { const p = new Path2D('M-134 -30 C-60 -30 70 -44 142 -62 C158 8 78 58 0 60 C-86 60 -146 26 -134 -30 Z'); P(c, p, GIGI, 1.5); c.save(); c.clip(p); garis(c, 'M-124 16 L-56 14 M-34 12 L38 4 M70 0 L136 -14', .8); c.restore(); },
  O: c => { P(c, elips(6, 10, 50, 64), GELAP, 1.5); garis(c, 'M-24 96 C0 106 24 104 40 94', .7); },
  U: c => { P(c, elips(8, 6, 34, 38), GELAP, 1.5); garis(c, 'M-18 68 C4 76 24 74 36 66', .7); },
  ngilu: c => { const p = new Path2D('M-132 40 C-120 -26 -40 -46 24 -50 C96 -52 140 -28 146 8 C152 34 136 40 112 34 C40 18 -40 26 -104 52 C-122 58 -134 54 -132 40 Z'); c.save(); c.clip(p); P(c, p, LIDAH, 0); P(c, 'M-140 -70 L160 -90 L160 -22 C60 -34 -60 -14 -130 16 Z', GIGI, .7); P(c, 'M-150 70 C-60 18 60 6 160 30 L160 90 L-150 90 Z', GIGI, .7); c.restore(); P(c, p, null, 1.5); },
  tawa: c => { const p = new Path2D('M-160 -70 C-60 -44 70 -56 164 -96 C176 56 98 150 4 154 C-100 152 -168 60 -160 -70 Z'); c.save(); c.clip(p); P(c, p, GELAP, 0); P(c, elips(4, 140, 118, 78), LIDAH, 0); P(c, 'M-180 -100 L190 -130 L176 -40 C70 -8 -60 -4 -166 -20 Z', GIGI, .7); c.restore(); P(c, p, null, 1.5); },
};
export const NAMA_MULUT = Object.keys(MULUT);

// ---------- kepala ----------
const WAJAH = {
  bulat: 'M-330 -60 C-350 -330 -180 -470 40 -470 C270 -470 388 -300 388 -60 C388 200 262 462 44 462 C-190 462 -318 240 -330 -60 Z',
  panjang: 'M-306 -80 C-326 -360 -170 -500 34 -500 C246 -500 356 -330 356 -80 C356 230 250 508 46 508 C-168 508 -292 250 -306 -80 Z',
  kotak: 'M-330 -80 C-344 -340 -180 -470 40 -470 C270 -470 384 -310 384 -80 C384 210 372 382 238 446 C150 476 -10 476 -92 444 C-250 380 -318 200 -330 -80 Z',
};
function rambutBelakang(c, k) {
  if (k.rambut === 'panjang') P(c, 'M-300 -260 C-470 -40 -452 330 -420 560 C-300 640 -120 610 -40 520 L240 520 C330 560 420 520 430 430 C400 200 410 -60 330 -260 Z', k.warnaRambut);
  if (k.rambut === 'kerudung') P(c, 'M-60 -520 C-360 -520 -452 -270 -442 20 C-436 250 -420 420 -452 640 C-260 760 330 770 470 640 C420 430 432 250 430 20 C430 -270 250 -520 -60 -520 Z', gelap(k.warnaRambut, .84));
}
function rambutDepan(c, k) {
  const w = k.warnaRambut, r = k.rambut;
  if (r === 'rapi') { P(c, 'M-336 130 C-430 -120 -404 -520 30 -528 C330 -528 430 -330 392 -92 C372 -200 330 -262 262 -292 C150 -232 -40 -214 -196 -248 C-232 -160 -250 -40 -246 108 C-262 70 -286 40 -300 20 C-322 50 -334 90 -336 130 Z', w); garis(c, 'M262 -292 C300 -320 324 -352 332 -384 M-150 -300 C-40 -270 60 -274 150 -300 M-160 -350 C-70 -400 40 -420 130 -414', .8, '#000'); }
  if (r === 'poni') { P(c, 'M-340 150 C-440 -120 -400 -536 40 -540 C340 -540 440 -330 398 -84 C380 -124 356 -150 330 -166 L312 -120 C290 -166 256 -196 216 -210 L196 -150 C150 -200 90 -216 20 -214 C-60 -212 -140 -216 -214 -250 C-226 -160 -232 -60 -236 60 L-262 0 C-300 30 -326 90 -340 150 Z', w); }
  if (r === 'acak') { // jumbai pendek melengkung mengikuti bentuk kepala
    let d = 'M-336 140 C-346 96 -356 60 -372 20'; const n = 15; for (let i = 0; i <= n; i++) { const a = (178 + i * 190 / n) * Math.PI / 180, q = 1 + .035 * Math.sin(i * 2.4), x = 20 + Math.cos(a) * 415 * q, y = -170 + Math.sin(a) * 372 * q, b = a + .1, x2 = 20 + Math.cos(b) * 382, y2 = -170 + Math.sin(b) * 338; d += ` Q${(x + 20 * Math.cos(a - .12)).toFixed(0)} ${(y + 20 * Math.sin(a - .12)).toFixed(0)} ${x.toFixed(0)} ${y.toFixed(0)} L${x2.toFixed(0)} ${y2.toFixed(0)}`; }
    P(c, d + ' C376 -150 352 -190 322 -212 C318 -196 312 -184 300 -170 C284 -206 262 -226 236 -238 C232 -218 222 -200 206 -186 C186 -222 152 -238 118 -246 C112 -224 98 -206 78 -192 C54 -226 14 -242 -26 -246 C-32 -224 -48 -204 -70 -190 C-96 -226 -140 -238 -186 -240 C-222 -160 -236 -40 -236 70 C-250 50 -260 30 -268 8 C-300 40 -326 90 -336 140 Z', w); garis(c, 'M-120 -400 C-60 -440 20 -450 80 -440 M120 -400 C190 -390 240 -350 270 -310', .7, '#000'); }
  if (r === 'peci') { P(c, 'M-318 116 C-350 0 -350 -120 -330 -210 L-226 -206 C-240 -100 -240 10 -236 90 L-262 30 C-290 50 -308 84 -318 116 Z', k.warnaRambut); P(c, 'M-352 -190 C-372 -330 -356 -500 -318 -590 C-120 -640 200 -640 356 -580 C396 -480 410 -330 398 -200 C200 -262 -150 -262 -352 -190 Z', k.warnaTopi || '#26242c'); garis(c, 'M-318 -590 C-120 -540 200 -540 356 -580', .8); P(c, 'M-346 -262 C-150 -330 200 -330 404 -272 L402 -236 C200 -296 -150 -296 -350 -226 Z', k.aksen || '#c9a24b', .7); }
  if (r === 'topi') { P(c, 'M-318 116 C-350 0 -350 -120 -330 -210 L-226 -206 C-240 -100 -240 10 -236 90 L-262 30 C-290 50 -308 84 -318 116 Z', k.warnaRambut); P(c, 'M-360 -190 C-400 -450 -200 -590 30 -590 C270 -590 410 -440 398 -226 C200 -280 -160 -270 -360 -190 Z', k.warnaTopi || '#3f6fb0'); P(c, 'M150 -270 C290 -300 470 -276 560 -190 C566 -160 540 -150 510 -160 C400 -196 270 -206 150 -196 C130 -216 130 -252 150 -270 Z', gelap(k.warnaTopi || '#3f6fb0', .82)); }
  if (r === 'botak') { garis(c, 'M60 -400 C120 -402 176 -376 210 -336', 1, 'rgba(255,255,255,.55)'); P(c, 'M-318 130 C-356 20 -356 -80 -330 -150 L-250 -110 C-256 -30 -248 40 -240 100 L-262 40 C-290 60 -308 96 -318 130 Z', k.warnaRambut); }
  if (r === 'panjang') { P(c, 'M-330 260 C-450 -80 -420 -540 40 -544 C360 -540 460 -260 420 180 C404 40 380 -90 320 -190 C180 -190 20 -240 -70 -330 C-130 -240 -210 -170 -262 -130 C-270 0 -286 130 -330 260 Z', w); }
  if (r === 'kerudung') {
    const p = new Path2D('M20 -540 C-320 -540 -426 -290 -414 20 C-404 270 -330 470 -430 640 C-250 740 300 760 450 640 C380 480 424 260 428 20 C432 -290 300 -540 20 -540 Z M40 -330 C210 -330 330 -190 336 10 C338 230 220 420 50 420 C-130 420 -244 220 -250 10 C-250 -190 -130 -330 40 -330 Z');
    c.fillStyle = bayang || w; c.fill(p, 'evenodd'); if (bayang) return; c.lineWidth = L; c.strokeStyle = G; c.stroke(p);
    garis(c, 'M-250 330 C-200 430 -90 520 60 540 M60 540 C200 520 290 430 320 330 M60 540 C40 600 0 650 -60 690 M-330 -120 C-352 20 -340 160 -300 290', .8, gelap(w, .6));
    P(c, elips(60, 540, 17, 17), k.aksen || '#e7c65a', .7);
  }
}
function kumis(c, k) {
  const w = k.warnaRambut;
  if (k.kumis === 'tebal') P(c, 'M108 128 C40 104 -60 126 -110 200 C-66 188 -34 190 -8 186 C40 178 76 172 104 158 C140 168 186 164 228 152 C250 150 276 154 300 158 C262 100 172 96 108 128 Z', w, .9);
  if (k.kumis === 'tipis') garis(c, 'M96 146 C50 146 0 160 -40 186 M116 144 C160 140 210 146 250 164', 2.4, w);
  if (k.jenggot) P(c, 'M-250 210 C-200 250 -160 330 -90 370 C0 400 170 392 250 330 C300 280 330 200 352 130 C350 330 250 560 60 566 C-120 566 -230 400 -250 210 Z', w, .9);
}
function mata(c, k, e, s) {
  const tertutup = s.kedip, [ax, ay] = [s.lirik?.[0] ?? .5, s.lirik?.[1] ?? 0];
  for (const [x, y, rx, ry, i] of [[-86, -4, 100, 74, 0], [214, -36, 96, 71, 1]]) {
    // alis: ujung dalam (dekat hidung) turun saat marah
    c.save(); c.translate(x + 6, y - 132 + e.alis[0]); c.rotate(-.05 + (i ? -1 : 1) * e.alis[1]); garis(c, 'M-88 8 C-40 -10 40 -14 86 -2', k.alisTebal ? 4.2 : 1.25, k.alisTebal ? k.warnaRambut : G); c.restore();
    if (tertutup) { garis(c, `M${x - 78} ${y - 2} C${x - 40} ${y + 34} ${x + 40} ${y + 30} ${x + 80} ${y - 10}`, 1.2); if (k.bulu) garis(c, `M${x + 70} ${y + 4} L${x + 98} ${y + 16}`, 1.4); continue; }
    if (k.mata === 'titik') { P(c, elips(x + ax * 22, y + ay * 14, 30 * Math.max(.6, e.pupil), 40 * Math.max(.6, e.pupil)), '#111', 0); continue; }
    const putih = elips(x, y, rx, ry, -.06); P(c, putih, '#fff', 0);
    c.save(); c.clip(putih); const r = 45 * e.pupil, bx = rx - r - 6, by = ry - r - 4; P(c, elips(x + ax * bx, y + ay * Math.max(4, by), r, r), '#111', 0);
    if (e.kelopak) { c.fillStyle = k.kulitGelap; c.fillRect(x - rx - 9, y - ry - 9, rx * 2 + 18, ry * 2 * e.kelopak + 9); garis(c, `M${x - rx - 9} ${y - ry + ry * 2 * e.kelopak} L${x + rx + 9} ${y - ry + ry * 2 * e.kelopak}`, 1.4); }
    c.restore(); garis(c, putih, 1.1);
    if (k.bulu) garis(c, i ? `M${x + 80} ${y - 40} L${x + 114} ${y - 62} M${x + 90} ${y - 22} L${x + 124} ${y - 36}` : `M${x - 80} ${y - 38} L${x - 114} ${y - 58} M${x - 92} ${y - 18} L${x - 124} ${y - 30}`, 1.5);
    if (k.kantung) garis(c, `M${x - 70} ${y + 88} C${x - 30} ${y + 108} ${x + 30} ${y + 106} ${x + 66} ${y + 84}`, .8, k.kulitGelap);
  }
  if (k.kacamata) { for (const [x, y] of [[-86, -4], [214, -36]]) garis(c, elips(x, y, 128, 108), 2.6); garis(c, 'M42 -18 C60 -34 76 -36 88 -30 M-212 -14 L-320 10', 2.6); }
}
function kepala(c, k, s) {
  const e = EKSPRESI[s.ekspresi] || EKSPRESI.netral, w = new Path2D(WAJAH[k.wajah] || WAJAH.bulat);
  if (k.rambut !== 'kerudung') { P(c, 'M-300 -30 C-352 -96 -424 -50 -416 50 C-410 150 -356 200 -300 172 Z', k.kulitGelap); garis(c, 'M-318 -14 C-376 -40 -396 20 -388 70 C-382 118 -350 140 -326 128 M-352 26 C-338 44 -338 70 -346 90', .7); }
  P(c, w, k.kulitGelap, 0);
  c.save(); c.clip(w); c.translate(74, 66); c.scale(.965, .965); P(c, w, k.kulit, 0); c.restore();
  c.save(); c.clip(w); c.translate(6, 36); bayang = k.kulitGelap; rambutDepan(c, k); bayang = null; c.restore();
  P(c, w, null, 1.1);
  if (k.jenggot) kumis(c, { ...k, kumis: null });
  garis(c, 'M116 34 C140 70 166 112 146 134 C136 146 116 146 100 140', 1.05);
  if (k.keriput) garis(c, 'M-70 130 C-92 160 -100 196 -92 230 M296 110 C312 140 314 176 302 208', .8);
  mata(c, k, e, s);
  c.save(); c.translate(96, k.kumis === 'tebal' ? 270 : 258); c.rotate(-.05); c.scale(.95, .95); (MULUT[s.mulut] || MULUT[e.mulut])(c); c.restore();
  if (k.kumis) kumis(c, { ...k, jenggot: null });
  if (s.keringat) for (const [x, y, z] of [[-190, -190, 1], [322, 40, .8]]) { c.save(); c.translate(x, y + 26 * ((s.t * .7 + z) % 1)); c.scale(z, z); P(c, 'M0 -34 C16 -8 24 6 24 20 C24 36 12 46 0 46 C-12 46 -24 36 -24 20 C-24 6 -16 -8 0 -34 Z', '#bfe6f7', .8); c.restore(); }
  rambutDepan(c, k);
}

// ---------- tangan ----------
const POSE = { // [xTangan, yTangan, arahSiku, bentuk, putar] untuk lengan belakang (kiri layar) dan depan
  turun:   { b: [-292, -650, 1, 'relaks', .06], d: [292, -650, -1, 'relaks', -.06] },
  tunjuk:  { b: [-292, -650, 1, 'relaks', .06], d: [620, -1130, 1, 'tunjuk', -1.5] },
  angkat:  { b: [-450, -1290, -1, 'telapak', 2.85], d: [450, -1290, 1, 'telapak', -2.85] },
  pegang:  { b: [-292, -650, 1, 'relaks', .06], d: [400, -850, 1, 'kepal', -1.35] },
  sodor:   { b: [-292, -650, 1, 'relaks', .06], d: [640, -1010, 1, 'kepal', -1.5] },
  pinggang:{ b: [-200, -800, 1, 'kepal', -.9], d: [200, -800, -1, 'kepal', .9] },
  ketik:   { b: [150, -900, 1, 'kepal', -1.2], d: [370, -940, 1, 'kepal', 1.2] },
  mikir:   { b: [-60, -880, 1, 'kepal', -1.3], d: [150, -1225, -1, 'kepal', 2.9] },
  silang:  { b: [170, -985, 1, 'kepal', -1.5], d: [-170, -940, -1, 'kepal', 1.5] },
};
export const NAMA_POSE = Object.keys(POSE);
function siku(sx, sy, hx, hy, a, b, arah) { const dx = hx - sx, dy = hy - sy; let d = Math.hypot(dx, dy); const m = a + b - 4; if (d > m) { hx = sx + dx * m / d; hy = sy + dy * m / d; d = m; } const u = Math.acos(Math.max(-1, Math.min(1, (a * a + d * d - b * b) / (2 * a * d)))), t = Math.atan2(hy - sy, hx - sx) + arah * u; return [sx + Math.cos(t) * a, sy + Math.sin(t) * a, hx, hy]; }
function telapak(c, k, bentuk) { // pergelangan di (0,0), jari ke +y
  const w = k.kulit;
  if (bentuk === 'telapak') { P(c, 'M-40 -6 C-50 30 -56 50 -96 70 C-112 82 -100 104 -80 98 C-62 92 -50 86 -44 84 L-52 164 C-52 184 -26 186 -22 166 L-14 108 L-8 182 C-6 202 20 202 20 182 L18 108 L34 172 C40 190 64 184 60 164 L46 98 L68 140 C78 156 98 144 92 126 L60 54 C52 30 44 10 40 -6 Z', w); return; }
  if (bentuk === 'tunjuk') { P(c, 'M-40 -6 C-54 30 -58 60 -46 92 C-30 116 6 118 20 104 L22 186 C24 208 54 208 54 186 L56 60 C54 30 46 10 40 -6 Z', w); garis(c, 'M-44 62 C-26 70 -4 70 18 62 M-46 88 C-28 94 -6 94 16 86 M20 104 L20 60', .8); return; }
  if (bentuk === 'kepal') { P(c, 'M-42 -6 C-64 26 -66 76 -44 100 C-16 122 34 120 52 96 C70 66 62 24 42 -6 Z', w); garis(c, 'M-24 108 L-20 66 M4 114 L6 68 M30 110 L30 66 M-50 46 C-20 66 10 62 34 48', .8); return; }
  P(c, 'M-42 -6 C-58 40 -56 90 -40 124 C-26 142 -8 136 -4 124 C4 142 26 138 28 120 C44 124 52 108 52 90 C54 50 50 16 42 -6 Z', w); garis(c, 'M-4 124 L-2 84 M28 120 L26 82 M50 40 C40 58 30 70 18 72', .8);
}
const BENDA = {
  hp: c => { P(c, 'M-56 -20 L56 -20 C66 -20 70 -14 70 -4 L70 176 C70 188 64 194 54 194 L-54 194 C-64 194 -70 188 -70 176 L-70 -4 C-70 -14 -66 -20 -56 -20 Z', '#2b2d33'); P(c, elips(-38, 14, 13, 13), '#565a63', .7); },
  kopi: c => { P(c, 'M-62 -30 L62 -30 L50 150 L-50 150 Z', 'rgba(236,244,246,.92)'); P(c, 'M-55 22 L55 22 L47 142 L-47 142 Z', '#4b2a18', .7); P(c, 'M-55 22 C-20 34 20 34 55 22 C20 12 -20 12 -55 22 Z', '#7a4a2c', .6); },
  uang: c => { P(c, 'M-34 -70 L116 -96 L130 -16 L-20 10 Z', '#c9a06b'); P(c, elips(48, -43, 25, 25), '#e8cfa3', .7); garis(c, 'M-14 -56 L10 -60 M88 -22 L112 -26', .8); },
  tas: c => { garis(c, 'M-30 40 C-40 100 -60 130 -78 160 M30 40 C40 100 60 130 78 160', 1.2); P(c, 'M-92 150 C-116 260 -112 340 -84 384 L84 384 C112 340 116 260 92 150 Z', 'rgba(232,240,246,.9)'); },
};
export const NAMA_BENDA = Object.keys(BENDA);

function lengan(c, k, p, sisi, s, benda) {
  const sx = sisi * 205, sy = -1222, goyang = s.goyang * sisi * 5; const [ex, ey, hx, hy] = siku(sx, sy, p[0], p[1] + goyang, 300, 290, p[2]);
  // satu garis luar menerus untuk lengan: hitam dulu, kulit di atasnya
  const j = new Path2D(); j.moveTo(sx, sy); j.lineTo(ex, ey); j.lineTo(hx, hy);
  c.save(); c.lineJoin = c.lineCap = 'round'; c.lineWidth = 92 + L * 2; c.strokeStyle = G; c.stroke(j); c.lineWidth = 92; c.strokeStyle = k.lenganPanjang ? k.baju : k.kulit; c.stroke(j); c.restore();
  if (!k.lenganPanjang) lenganBaju(c, k, sx, sy, ex, ey, sisi);
  if (!k.lenganPanjang && Math.hypot(hx - sx, hy - sy) < 270) { const f = new Path2D(), g = new Path2D(); f.moveTo(ex, ey); f.lineTo(hx, hy); g.moveTo(ex + (sx - ex) * .12, ey + (sy - ey) * .12); g.lineTo(ex, ey); c.save(); c.lineCap = 'round'; c.lineWidth = 92 + L * 2; c.strokeStyle = G; c.stroke(f); c.lineWidth = 92; c.strokeStyle = k.kulit; c.stroke(f); c.stroke(g); c.restore(); }
  // tangan menutup ujung lengan (tanpa garis di pergelangan)
  c.save(); c.translate(hx, hy); c.rotate(p[4]);
  if (benda && benda !== 'uang') { c.save(); c.translate(0, 40); c.rotate(-p[4]); c.translate(0, benda === 'tas' ? 0 : -90); BENDA[benda](c); c.restore(); }
  if (benda === 'uang') { c.save(); c.translate(6, 70); c.rotate(-p[4]); BENDA.uang(c); c.restore(); }
  telapak(c, k, p[3]); c.fillStyle = k.lenganPanjang ? k.baju : k.kulit; c.fillRect(-39, -30, 78, 36); c.restore();
}
function lenganBaju(c, k, sx, sy, ex, ey, sisi) {
  const a = Math.atan2(ey - sy, ex - sx), nx = -Math.sin(a), ny = Math.cos(a), q = 205, r = 80, u = 84, mx = sx + Math.cos(a) * q, my = sy + Math.sin(a) * q;
  const isi = new Path2D(); isi.arc(sx, sy, r, a + Math.PI / 2, a - Math.PI / 2); isi.lineTo(mx - nx * u, my - ny * u); isi.quadraticCurveTo(mx + Math.cos(a) * 14, my + Math.sin(a) * 14, mx + nx * u, my + ny * u); isi.closePath();
  P(c, isi, k.baju, 0); if (k.motif) motif(c, isi, k);
  // garis luar: lengkung bahu dari pangkal leher ke sisi luar, turun ke ujung lengan baju, lalu sebagian sisi dalam
  const tepi = new Path2D(), o = sisi > 0 ? -1 : 1, rad = Math.PI / 180;
  let a0 = sisi > 0 ? -104 * rad : -76 * rad, a1 = a + o * Math.PI / 2; if (sisi > 0) while (a1 < a0) a1 += TAU; else while (a1 > a0) a1 -= TAU;
  tepi.arc(sx, sy, r, a0, a1, sisi < 0); tepi.lineTo(mx + o * nx * u, my + o * ny * u); tepi.quadraticCurveTo(mx + Math.cos(a) * 14, my + Math.sin(a) * 14, mx - o * nx * u, my - o * ny * u); tepi.lineTo(sx - o * nx * r + Math.cos(a) * 70, sy - o * ny * r + Math.sin(a) * 70); garis(c, tepi, 1);
}
function motif(c, area, k) { // kawung sederhana untuk baju batik
  c.save(); c.clip(area); c.fillStyle = k.motif; for (let y = -1340; y < -560; y += 92) for (let x = -520; x < 700; x += 92) { const o = (Math.round(y / 92) & 1) * 46; for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + Math.PI / 4; c.beginPath(); c.ellipse(x + o + Math.cos(a) * 20, y + Math.sin(a) * 20, 17, 8, a, 0, TAU); c.fill(); } } c.restore();
}

// ---------- badan ----------
function kaki(c, k, s) {
  const j = s.jalan ? Math.sin(s.jalan * TAU) : 0;
  for (const i of [-1, 1]) {
    const px = i * 100, ay = j * i * .34, kx = px + Math.sin(ay) * 350, angkat = s.jalan ? Math.max(0, Math.cos(s.jalan * TAU) * i) * 46 : 0, fx = px + Math.sin(ay) * 640 + (s.jalan ? 0 : i * 14), fy = -46 - angkat;
    const p = new Path2D(); p.moveTo(px, PINGGUL_Y + 40); p.lineTo(kx, -370); p.lineTo(fx, fy);
    c.save(); c.lineJoin = 'round'; c.lineCap = 'butt'; const w = k.celana === 'panjang' ? 150 : 104; c.lineWidth = w + L * 2; c.strokeStyle = G; c.stroke(p); c.lineWidth = w; c.strokeStyle = k.celana === 'panjang' ? k.warnaCelana : k.kulit; c.stroke(p); c.restore();
    c.save(); c.translate(fx, fy);
    if (k.alas === 'sepatu') { P(c, 'M-62 -30 L56 -30 C96 -10 150 -2 154 30 L154 46 L-66 46 C-74 20 -72 -10 -62 -30 Z', '#33343b'); P(c, 'M-68 30 L156 30 L156 48 L-68 48 Z', '#f0efec', .8); }
    else { P(c, 'M-54 -34 L52 -34 C70 -10 130 -4 142 18 C146 32 136 38 120 38 L-52 38 C-66 20 -62 -10 -54 -34 Z', k.kulit); c.fillStyle = k.celana === 'panjang' ? k.warnaCelana : k.kulit; c.fillRect(-49, -60, 98, 36); garis(c, 'M136 12 C124 14 116 18 112 26 M112 8 C102 12 96 18 94 26', .7); P(c, 'M-62 36 L148 36 L146 50 L-60 50 Z', '#4a5a78', .8); garis(c, 'M20 34 C36 4 60 -10 84 -8', 2.4, '#2f3d57'); }
    c.restore();
  }
  if (k.celana === 'rok') { P(c, 'M-226 -790 C-270 -520 -286 -280 -290 -96 C-120 -66 120 -66 290 -96 C286 -280 270 -520 226 -790 Z', k.warnaCelana); garis(c, 'M-110 -500 C-124 -360 -130 -230 -130 -100 M90 -540 C108 -380 116 -240 116 -96', .8, gelap(k.warnaCelana, .62)); }
  else if (k.celana !== 'panjang') P(c, 'M-222 -800 L222 -800 L238 -432 C170 -416 80 -416 22 -430 L0 -600 L-22 -430 C-80 -416 -170 -416 -238 -432 Z', k.warnaCelana);
  else P(c, 'M-218 -800 L218 -800 L180 -560 L24 -560 L0 -610 L-24 -560 L-180 -560 Z', k.warnaCelana, 0);
}
function badan(c, k) {
  P(c, 'M-72 -1390 L-72 -1280 C-60 -1210 60 -1210 72 -1280 L72 -1390 Z', k.kulitGelap);
  const t = new Path2D('M-96 -1318 C-160 -1300 -230 -1290 -268 -1230 C-256 -1060 -236 -900 -238 -752 C-120 -728 120 -728 238 -752 C236 -900 256 -1060 268 -1230 C230 -1290 160 -1300 96 -1318 C70 -1232 -70 -1232 -96 -1318 Z');
  P(c, t, k.baju, 0); if (k.motif) motif(c, t, k);
  c.save(); c.clip(t); P(c, 'M-300 -1300 L-190 -1300 C-196 -1100 -170 -900 -150 -700 L-300 -700 Z', 'rgba(0,0,0,.13)', 0); P(c, 'M130 -1010 C60 -960 -40 -940 -120 -950 C-30 -920 80 -930 130 -1010 Z M190 -880 C110 -830 0 -810 -90 -820 C20 -786 130 -800 190 -880 Z', gelap(k.baju, .78), 0); c.restore();
  garis(c, t, 1);
  if (k.kerah) P(c, 'M-96 -1318 L-128 -1282 L-46 -1196 L0 -1240 L46 -1196 L128 -1282 L96 -1318 C70 -1240 -70 -1240 -96 -1318 Z', gelap(k.baju, .9)), garis(c, 'M0 -1236 L0 -742', .8);
  else garis(c, 'M-116 -1310 C-86 -1206 86 -1206 116 -1310', .9);
  if (k.celemek) { P(c, 'M-140 -1130 L140 -1130 L176 -960 L214 -620 C80 -596 -80 -596 -214 -620 L-176 -960 Z', k.celemek); garis(c, 'M-140 -1130 L-104 -1300 M140 -1130 L104 -1300', 3, gelap(k.celemek, .7)); P(c, 'M-86 -880 L86 -880 L78 -748 L-78 -748 Z', gelap(k.celemek, .9), .8); }
}

const BAWAAN = { kulit: '#efcfb2', wajah: 'bulat', rambut: 'rapi', warnaRambut: '#2a2928', baju: '#6d7484', celana: 'pendek', warnaCelana: '#7d7a68', alas: 'sandal', mata: 'bulat' };
// s: { x, y, skala, hadap, ekspresi, mulut, kedip, lirik, pose, benda, miring, naik, goyang, napas, jalan, t, keringat }   zoom: skala kamera (untuk tebal garis)
export function gambarKarakter(c, rupa, s, zoom = 1) {
  const k = { ...BAWAAN, ...rupa }; k.kulitGelap ||= gelap(k.kulit, [.97, .89, .79]); const z = s.skala * zoom;
  L = Math.max(5, 2.3 / z);                          // wide: garis tidak pernah di bawah 2,3 px
  c.save(); c.lineCap = c.lineJoin = 'round'; c.translate(s.x, s.y); c.scale(s.skala * s.hadap, s.skala);
  const pose = POSE[s.pose] || POSE.turun, kep = () => { c.save(); c.translate(0, LEHER_Y + s.naik); c.rotate(s.miring); c.translate(0, KEPALA_Y - LEHER_Y); };
  c.save(); c.translate(0, 0); if (s.jalan) c.translate(0, -Math.abs(Math.sin(s.jalan * TAU)) * 24);
  kep(); rambutBelakang(c, k); c.restore();
  kaki(c, k, s);
  c.save(); c.translate(0, PINGGUL_Y); c.scale(1, 1 + s.napas); c.translate(0, -PINGGUL_Y);
  badan(c, k); c.restore();
  lengan(c, k, pose.b, -1, s, null); if (k.rambut === 'kerudung' || s.pose !== 'mikir') lengan(c, k, pose.d, 1, s, s.benda);
  kep(); kepala(c, k, s); c.restore();
  if (k.rambut !== 'kerudung' && s.pose === 'mikir') lengan(c, k, pose.d, 1, s, s.benda);
  c.restore(); c.restore();
}
