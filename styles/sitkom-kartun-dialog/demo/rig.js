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
  kaget:   { alis: [-14, -.08], kelopak: 0, pupil: .42, mulut: 'ngilu' },
  bingung: { alis: [-10, -.16], kelopak: 0, pupil: .85, mulut: 'gelombang' },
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
};
export const NAMA_MULUT = Object.keys(MULUT);

// ---------- kepala ----------
const WAJAH = {
  bulat: 'M-330 -60 C-350 -330 -180 -470 40 -470 C270 -470 388 -300 388 -60 C388 200 262 462 44 462 C-190 462 -318 240 -330 -60 Z',
  panjang: 'M-306 -80 C-326 -360 -170 -500 34 -500 C246 -500 356 -330 356 -80 C356 230 250 508 46 508 C-168 508 -292 250 -306 -80 Z',
  kotak: 'M-330 -80 C-344 -340 -180 -470 40 -470 C270 -470 384 -310 384 -80 C384 210 372 382 238 446 C150 476 -10 476 -92 444 C-250 380 -318 200 -330 -80 Z',
};
const KERUDUNG = 'M20 -540 C-320 -540 -426 -290 -414 20 C-404 270 -330 470 -430 640 C-250 740 300 760 450 640 C380 480 424 260 428 20 C432 -290 300 -540 20 -540 Z'; // tepi luar
function rambutBelakang(c, k) {
  if (k.rambut === 'panjang') P(c, 'M-300 -260 C-470 -40 -452 330 -420 560 C-300 640 -120 610 -40 520 L240 520 C330 560 420 520 430 430 C400 200 410 -60 330 -260 Z', k.warnaRambut);
  if (k.rambut === 'kerudung') P(c, 'M-60 -520 C-360 -520 -452 -270 -442 20 C-436 250 -420 420 -452 640 C-260 760 330 770 470 640 C420 430 432 250 430 20 C430 -270 250 -520 -60 -520 Z', gelap(k.warnaRambut, .84));
}
function rambutDepan(c, k) {
  const w = k.warnaRambut, r = k.rambut;
  if (r === 'rapi') { P(c, 'M-336 130 C-430 -120 -404 -520 30 -528 C330 -528 430 -330 392 -92 C372 -200 330 -262 262 -292 C150 -232 -40 -214 -196 -248 C-232 -160 -250 -40 -246 108 C-262 70 -286 40 -300 20 C-322 50 -334 90 -336 130 Z', w); garis(c, 'M262 -292 C300 -320 324 -352 332 -384 M-150 -300 C-40 -270 60 -274 150 -300 M-160 -350 C-70 -400 40 -420 130 -414', .8, '#000'); }
  if (r === 'poni') { P(c, 'M-340 150 C-440 -120 -400 -536 40 -540 C340 -540 440 -330 398 -84 C380 -150 356 -200 330 -226 L312 -190 C290 -226 256 -246 216 -256 L196 -208 C150 -246 90 -258 20 -256 C-60 -254 -140 -252 -214 -250 C-226 -160 -232 -60 -236 60 L-262 0 C-300 30 -326 90 -340 150 Z', w); }
  if (r === 'acak') { // jumbai pendek melengkung mengikuti bentuk kepala
    let d = 'M-336 140 C-346 96 -356 60 -372 20'; const n = 15; for (let i = 0; i <= n; i++) { const a = (178 + i * 190 / n) * Math.PI / 180, q = 1 + .035 * Math.sin(i * 2.4), x = 20 + Math.cos(a) * 415 * q, y = -170 + Math.sin(a) * 372 * q, b = a + .1, x2 = 20 + Math.cos(b) * 382, y2 = -170 + Math.sin(b) * 338; d += ` Q${(x + 20 * Math.cos(a - .12)).toFixed(0)} ${(y + 20 * Math.sin(a - .12)).toFixed(0)} ${x.toFixed(0)} ${y.toFixed(0)} L${x2.toFixed(0)} ${y2.toFixed(0)}`; }
    P(c, d + ' C376 -150 352 -190 322 -212 C318 -196 312 -184 300 -170 C284 -206 262 -226 236 -238 C232 -218 222 -200 206 -186 C186 -222 152 -238 118 -246 C112 -224 98 -206 78 -192 C54 -226 14 -242 -26 -246 C-32 -224 -48 -204 -70 -190 C-96 -226 -140 -238 -186 -240 C-222 -160 -236 -40 -236 70 C-250 50 -260 30 -268 8 C-300 40 -326 90 -336 140 Z', w); garis(c, 'M-120 -400 C-60 -440 20 -450 80 -440 M120 -400 C190 -390 240 -350 270 -310', .7, '#000'); }
  if (r === 'peci') { P(c, 'M-318 116 C-350 0 -350 -120 -330 -210 L-226 -206 C-240 -100 -240 10 -236 90 L-262 30 C-290 50 -308 84 -318 116 Z', k.warnaRambut); P(c, 'M-352 -190 C-372 -330 -356 -500 -318 -590 C-120 -640 200 -640 356 -580 C396 -480 410 -330 398 -200 C200 -262 -150 -262 -352 -190 Z', k.warnaTopi || '#26242c'); garis(c, 'M-318 -590 C-120 -540 200 -540 356 -580', .8); P(c, 'M-346 -262 C-150 -330 200 -330 404 -272 L402 -236 C200 -296 -150 -296 -350 -226 Z', k.aksen || '#c9a24b', .7); }
  if (r === 'topi') { P(c, 'M-318 116 C-350 0 -350 -120 -330 -210 L-226 -206 C-240 -100 -240 10 -236 90 L-262 30 C-290 50 -308 84 -318 116 Z', k.warnaRambut); P(c, 'M-360 -190 C-400 -450 -200 -590 30 -590 C270 -590 410 -440 398 -226 C200 -280 -160 -270 -360 -190 Z', k.warnaTopi || '#3f6fb0'); P(c, 'M150 -270 C290 -300 470 -276 560 -190 C566 -160 540 -150 510 -160 C400 -196 270 -206 150 -196 C130 -216 130 -252 150 -270 Z', gelap(k.warnaTopi || '#3f6fb0', .82)); }
  if (r === 'botak') { garis(c, 'M60 -400 C120 -402 176 -376 210 -336', 1, 'rgba(255,255,255,.55)'); P(c, 'M-318 130 C-356 20 -356 -80 -330 -150 L-250 -110 C-256 -30 -248 40 -240 100 L-262 40 C-290 60 -308 96 -318 130 Z', k.warnaRambut); }
  if (r === 'panjang') { P(c, 'M-330 260 C-450 -80 -420 -540 40 -544 C360 -540 460 -260 420 180 C404 40 390 -110 336 -232 C180 -226 20 -260 -70 -330 C-130 -240 -210 -170 -262 -130 C-270 0 -286 130 -330 260 Z', w); }
  if (r === 'kerudung') {
    const p = new Path2D(KERUDUNG + ' M40 -330 C210 -330 330 -190 336 10 C338 230 220 420 50 420 C-130 420 -244 220 -250 10 C-250 -190 -130 -330 40 -330 Z');
    c.fillStyle = bayang || w; c.fill(p, 'evenodd'); if (bayang) return; c.lineWidth = L; c.strokeStyle = G; c.stroke(p);
    garis(c, 'M-250 330 C-200 430 -90 520 60 540 M60 540 C200 520 290 430 320 330 M60 540 C40 600 0 650 -60 690 M-330 -120 C-352 20 -340 160 -300 290', .8, gelap(w, .6));
    P(c, elips(60, 540, 17, 17), k.aksen || '#e7c65a', .7);
  }
}
function kumis(c, k) {
  const w = k.warnaBulu;
  if (k.kumis === 'tebal') P(c, 'M108 128 C40 104 -60 126 -110 200 C-66 188 -34 190 -8 186 C40 178 76 172 104 158 C140 168 186 164 228 152 C250 150 276 154 300 158 C262 100 172 96 108 128 Z', w, .9);
  if (k.kumis === 'tipis') garis(c, 'M-40 200 C0 174 50 160 106 166 C160 156 210 160 250 178', 2.4, w);
  if (k.jenggot) { const [xl, xr] = { panjang: [-259, 336], kotak: [-290, 384] }[k.wajah] || [-280, 365]; P(c, `M${xl} 210 C-200 250 -160 330 -90 370 C0 400 170 392 250 330 C300 280 330 200 ${xr} 130 C${xr} 330 ${xr - 80} 560 60 566 C-120 566 ${xl - 12} 400 ${xl} 210 Z`, w, .9); }
}
function mata(c, k, e, s) {
  const tertutup = s.kedip, [lx, ly] = [s.lirik?.[0] ?? .5, s.lirik?.[1] ?? 0], jauh = Math.max(1, Math.hypot(lx, ly)), ax = lx / jauh, ay = ly / jauh; // pupil tidak pernah keluar dari mata
  for (const [x, y, rx, ry, i] of [[-86, -4, 100, 74, 0], [214, -36, 96, 71, 1]]) {
    // alis: ujung dalam (dekat hidung) turun saat marah
    c.save(); c.translate(x + 6, y - 132 + e.alis[0]); c.rotate(-.05 + (i ? -1 : 1) * e.alis[1]); garis(c, 'M-88 8 C-40 -10 40 -14 86 -2', k.alisTebal ? 4.2 : 1.25, k.alisTebal ? k.warnaBulu : G); c.restore();
    if (tertutup) { garis(c, `M${x - 78} ${y - 2} C${x - 40} ${y + 34} ${x + 40} ${y + 30} ${x + 80} ${y - 10}`, 1.2); if (k.bulu) garis(c, i ? `M${x + 70} ${y + 4} L${x + 98} ${y + 16}` : `M${x - 70} ${y + 8} L${x - 98} ${y + 20}`, 1.4); continue; }
    if (k.mata === 'titik') { P(c, elips(x + ax * 22, y + ay * 14, 30 * Math.max(.6, e.pupil), 40 * Math.max(.6, e.pupil)), '#111', 0); continue; }
    const putih = elips(x, y, rx, ry, -.06); P(c, putih, '#fff', 0);
    c.save(); c.clip(putih); const r = 45 * e.pupil, bx = rx - r - 6, by = ry - r - 4; P(c, elips(x + ax * bx, y + ay * Math.max(4, by), r, r), '#111', 0);
    if (e.kelopak) { c.fillStyle = k.kulitGelap; c.fillRect(x - rx - 9, y - ry - 9, rx * 2 + 18, ry * 2 * e.kelopak + 9); garis(c, `M${x - rx - 9} ${y - ry + ry * 2 * e.kelopak} L${x + rx + 9} ${y - ry + ry * 2 * e.kelopak}`, 1.4); }
    c.restore(); garis(c, putih, 1.1);
    if (k.bulu) { const u = k.kacamata ? 16 : 0, v = k.kacamata ? 12 : 0; garis(c, i ? `M${x + 80 + u} ${y - 40 - v} l34 -22 M${x + 90 + u} ${y - 22 - v} l34 -14` : `M${x - 80 - u} ${y - 38 - v} l-34 -20 M${x - 92 - u} ${y - 18 - v} l-32 -12`, 1.5); } // dengan kacamata: bulu mata mulai dari bingkai, tidak bertumpuk
    if (k.kantung) garis(c, `M${x - 70} ${y + 88} C${x - 30} ${y + 108} ${x + 30} ${y + 106} ${x + 66} ${y + 84}`, .8, k.kulitGelap);
  }
  if (k.kacamata) { for (const [x, y] of [[-86, -4], [214, -36]]) garis(c, elips(x, y, 112, 102), 2.6); garis(c, 'M26 -18 C50 -34 80 -36 102 -30 M-198 -14 L-290 5', 2.6); }
}
function kepala(c, k, s) {
  const e = EKSPRESI[s.ekspresi] || EKSPRESI.netral, w = new Path2D(WAJAH[k.wajah] || WAJAH.bulat);
  const depan = () => { c.save(); if (k.wajah === 'panjang' && k.rambut !== 'kerudung') c.transform(.925, 0, 0, 1, -1, 0); rambutDepan(c, k); c.restore(); }; // muka panjang lebih sempit
  if (k.rambut !== 'kerudung') { P(c, 'M-300 -30 C-352 -96 -424 -50 -416 50 C-410 150 -356 200 -300 172 L-230 150 L-230 -30 Z', k.kulitGelap); garis(c, 'M-318 -14 C-376 -40 -396 20 -388 70 C-382 118 -350 140 -326 128 M-352 26 C-338 44 -338 70 -346 90', .7); }
  P(c, w, k.kulitGelap, 0);
  c.save(); c.clip(w); c.translate(74, 66); c.scale(.965, .965); P(c, w, k.kulit, 0); c.restore();
  c.save(); c.clip(w); c.translate(6, 36); bayang = k.kulitGelap; depan(); bayang = null; c.restore();
  P(c, w, null, 1.1);
  if (k.jenggot && k.rambut !== 'kerudung') kumis(c, { ...k, kumis: null });
  garis(c, 'M116 34 C140 70 166 112 146 134 C136 146 116 146 100 140', 1.05);
  if (k.keriput) garis(c, 'M-70 130 C-92 160 -100 196 -92 230 M296 110 C312 140 314 176 302 208', .8);
  mata(c, k, e, s);
  c.save(); c.translate(96, k.kumis === 'tebal' ? 270 : 258); c.rotate(-.05); c.scale(.95, .95); (MULUT[s.mulut] || MULUT[e.mulut])(c); c.restore();
  if (k.kumis) kumis(c, { ...k, jenggot: null });
  depan();
}

// ---------- lengan & tangan ----------
const POSE = { // [xPergelangan, yPergelangan, arahSiku, bentuk, putar] untuk lengan belakang (kiri layar) dan depan
  turun:   { b: [-262, -650, 1, 'relaks', .04], d: [262, -650, -1, 'relaks', -.04] },
  tunjuk:  { b: [-262, -650, 1, 'relaks', .04], d: [590, -1120, 1, 'tunjuk', -1.5] },
  angkat:  { b: [-450, -1290, -1, 'telapak', 2.85], d: [450, -1290, 1, 'telapak', -2.85] },
  pegang:  { b: [-262, -650, 1, 'relaks', .04], d: [400, -870, 1, 'kepal', -1.45] },
  sodor:   { b: [-262, -650, 1, 'relaks', .04], d: [600, -1010, 1, 'kepal', -1.5] },
  pinggang:{ b: [-250, -850, 1, 'kepal', -.9], d: [250, -850, -1, 'kepal', .9] },
  ketik:   { b: [215, -840, 1, 'kepal', -1.4], d: [360, -935, 1, 'kepal', -1.45] },
  mikir:   { b: [-60, -880, 1, 'kepal', -1.3], d: [235, -1215, 1, 'tunjuk', 2.95] },
  silang:  { b: [104, -1022, 1, 'kepal', -1.8, 340], d: [-96, -1014, -1, 'kepal', 1.82, 345] }, // angka ke-6: panjang lengan bawah. Tangan b memegang lengan atas d, tangan d terselip di bawah lengan b
};
export const NAMA_POSE = Object.keys(POSE);
function siku(sx, sy, hx, hy, a, b, arah) { const dx = hx - sx, dy = hy - sy; let d = Math.hypot(dx, dy); const m = a + b - 4; if (d > m) { hx = sx + dx * m / d; hy = sy + dy * m / d; d = m; } const u = Math.acos(Math.max(-1, Math.min(1, (a * a + d * d - b * b) / (2 * a * d)))), t = Math.atan2(hy - sy, hx - sx) + arah * u; return [sx + Math.cos(t) * a, sy + Math.sin(t) * a, hx, hy]; }
// anggota badan yang menirus: titik-titik [x, y, setengahLebar] sepanjang a -> sendi b (membulat) -> d
function ruas(a, b, d, lebar, n = 22) {
  const mix = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t], p1 = mix(a, b, .74), p2 = mix(b, d, .26), o = [];
  const w = t => { const x = t * (lebar.length - 1), i = Math.min(lebar.length - 2, Math.floor(x)), f = x - i, h = f * f * (3 - 2 * f); return lebar[i] + (lebar[i + 1] - lebar[i]) * h; };
  for (let i = 0; i <= n * 2; i++) { const t = i / (n * 2); let q; if (t < .37) q = mix(a, p1, t / .37); else if (t > .63) q = mix(p2, d, (t - .63) / .37); else { const v = (t - .37) / .26; q = mix(mix(p1, b, v), mix(b, p2, v), v); } o.push([...q, w(t)]); }
  return o;
}
// satu garis tepi utuh mengelilingi semua lingkaran di titik-titik r: mulus, tanpa undakan. Di sisi dalam tekukan tepinya lewat titik tengah, supaya lipatan tetap terisi
const sapu = (c, r, warna, tambah = 0) => {
  const p = new Path2D(), kiri = [], kanan = []; let lx = 0, ly = 0;
  for (let i = 1; i < r.length; i++) {
    const [ax, ay, aw] = r[i - 1], [bx, by, bw] = r[i], d = Math.hypot(bx - ax, by - ay) || 1, x = (bx - ax) / d, y = (by - ay) / d, v = aw + tambah, w = bw + tambah;
    const m = (v - w) / d, q = Math.sqrt(Math.max(0, 1 - m * m)), nx = x * m + y * q, ny = y * m - x * q, ox = x * m - y * q, oy = y * m + x * q, belok = Math.atan2(lx * y - ly * x, lx * x + ly * y); // n, o: arah garis singgung di kedua sisi
    if (Math.abs(belok) > .02) { (belok > 0 ? kanan : kiri).push([ax, ay]); for (let j = 1, n = Math.ceil(Math.abs(belok) * 8), [sisi, ux, uy] = belok > 0 ? [kiri, nx, ny] : [kanan, ox, oy]; j < n; j++) { const u = belok * (j / n - 1), cu = Math.cos(u), su = Math.sin(u); sisi.push([ax + (ux * cu - uy * su) * v, ay + (uy * cu + ux * su) * v]); } } // sisi luar tekukan membulat
    kiri.push([ax + nx * v, ay + ny * v], [bx + nx * w, by + ny * w]); kanan.push([ax + ox * v, ay + oy * v], [bx + ox * w, by + oy * w]); lx = x; ly = y;
  }
  const ujung = ([x, y, w], a, b) => p.arc(x, y, w + tambah, Math.atan2(a[1] - y, a[0] - x), Math.atan2(b[1] - y, b[0] - x));
  kiri.forEach(t => p.lineTo(...t)); ujung(r[r.length - 1], kiri[kiri.length - 1], kanan[kanan.length - 1]); kanan.reverse().forEach(t => p.lineTo(...t)); ujung(r[0], kanan[kanan.length - 1], kiri[0]); p.closePath();
  c.fillStyle = warna; c.fill(p); return p;
};
const jari = (c, w, lebar, ...t) => { const p = new Path2D(); p.moveTo(t[0], t[1]); if (t.length > 4) p.quadraticCurveTo(...t.slice(2)); else p.lineTo(t[2], t[3]); c.save(); c.lineCap = 'round'; c.lineWidth = lebar + L * 2; c.strokeStyle = G; c.stroke(p); c.lineWidth = lebar; c.strokeStyle = w; c.stroke(p); c.restore(); };
// Pergelangan di (0,0), jari ke +y, ibu jari di +x. Urutannya: garis telapak -> jari -> isi telapak, jadi pangkal jari menyatu tanpa sambungan.
const TELAPAK = 'M-30 -14 C-40 14 -54 34 -54 62 C-54 88 -44 104 -30 106 L32 106 C48 102 55 84 54 60 C53 34 40 14 30 -14 Z';
function tangan(c, k, bentuk) {
  const w = k.kulit, isi = new Path2D(TELAPAK), p = new Path2D(TELAPAK); if (bentuk === 'tutup') return; garis(c, p, 2);
  if (bentuk === 'telapak') { jari(c, w, 25, 36, 40, 84, 60, 104, 98); for (const [x, y, x2, y2] of [[-39, 92, -62, 160], [-14, 98, -22, 186], [13, 98, 16, 190], [38, 90, 52, 166]]) jari(c, w, 25, x, y, x2, y2); }
  else if (bentuk === 'tunjuk') { for (const [x, y] of [[-39, 122], [-14, 130], [12, 130]]) jari(c, w, 27, x, 90, x, y); jari(c, w, 27, 38, 80, 40, 200); }
  else if (bentuk === 'kepal') for (const [x, y] of [[-40, 132], [-14, 144], [13, 146], [39, 136]]) jari(c, w, 28, x, 84, x, y);
  else for (const [x, y, q] of [[-38, 146, -30], [-14, 164, -4], [11, 168, 20], [35, 156, 40]]) jari(c, w, 26, x, 88, x - 4, 128, q, y);
  P(c, isi, w, 0);
  if (bentuk === 'relaks') { jari(c, w, 26, 30, 34, 62, 58, 56, 112); c.save(); c.clip(isi); jari(c, w, 26, 26, 28, 26, 30); P(c, elips(22, 22, 36, 28), w, 0); c.restore(); }
  if (bentuk === 'tunjuk') { jari(c, w, 26, 28, 52, 50, 84, 8, 104); P(c, elips(20, 46, 18, 20), w, 0); }
  if (bentuk === 'telapak') garis(c, 'M-26 70 C-6 58 20 60 34 74', .7);
}
const BENDA = {
  hp: c => { P(c, 'M-56 -20 L56 -20 C66 -20 70 -14 70 -4 L70 176 C70 188 64 194 54 194 L-54 194 C-64 194 -70 188 -70 176 L-70 -4 C-70 -14 -66 -20 -56 -20 Z', '#2b2d33'); P(c, elips(-38, 14, 13, 13), '#565a63', .7); },
  kopi: c => { c.scale(1.2, 1.2); P(c, 'M-62 -30 L62 -30 L50 150 L-50 150 Z', 'rgba(236,244,246,.92)'); P(c, 'M-55 22 L55 22 L47 142 L-47 142 Z', '#4b2a18', .7); P(c, 'M-55 22 C-20 34 20 34 55 22 C20 12 -20 12 -55 22 Z', '#7a4a2c', .6); },
  uang: c => { c.translate(-34, 10); c.scale(1.45, 1.45); c.translate(34, -10); P(c, 'M-34 -70 L116 -96 L130 -16 L-20 10 Z', '#6fa8d8'); P(c, elips(48, -43, 22, 22), '#dcecf8', .7); garis(c, 'M-14 -56 L10 -60 M88 -22 L112 -26', .8); },
  tas: c => { garis(c, 'M-30 40 C-40 100 -60 130 -78 160 M30 40 C40 100 60 130 78 160', 1.2); P(c, 'M-92 150 C-116 260 -112 340 -84 384 L84 384 C112 340 116 260 92 150 Z', 'rgba(232,240,246,.9)'); },
};
export const NAMA_BENDA = Object.keys(BENDA);

const PUSAT = { kopi: [108, -84], hp: [112, -86], uang: [84, 30], tas: [92, -34] };   // titik genggam: jarak ke depan pergelangan, lalu geser tegak
const luwes = s => { const m = s.jalan ? s.langkah ?? 1 : 0; return m * m * (3 - 2 * m); }; // 0 = berdiri, 1 = berjalan penuh; tanpa sentakan di awal dan akhir
// Ayunan jalan: sudut lengan atas dan bawah dicampur dari pose berdiri ke pose jalan, jadi panjang lengan tetap dan luwes=0 persis pose berdiri.
function ayun([ex, ey, hx, hy], sx, sy, sisi, p, s, benda) {
  const m = p[3] === 'relaks' ? luwes(s) * (benda ? .2 : 1) : 0; if (!m) return [ex, ey, hx, hy, p[4]];
  const f = lambat => -sisi * Math.sin(s.jalan * TAU - lambat), a0 = Math.atan2(ey - sy, ex - sx), b0 = Math.atan2(hy - ey, hx - ex); // f: 1 = ke depan, berlawanan dengan kaki sisi yang sama
  const depan = .05 * sisi + f(0) * (sisi > 0 ? .22 + .17 * f(0) : .3 + .1 * f(0)) + (sisi > 0 && !benda ? .5 * (1 - m) * (1 - f(0)) : 0), tekuk = .32 + .2 * f(.5), a = a0 + (Math.PI / 2 - depan - a0) * m, b = b0 + (Math.PI / 2 - depan - tekuk - b0) * m; // lengan jauh tidak mengayun ke balik badan, supaya tidak mengintip setipis garis; siku menekuk saat ke depan, lengan bawah sedikit terlambat; lengan jauh menjauh dulu dari badan saat mulai dan berhenti, supaya bisa pindah ke belakang badan tanpa terpotong
  ex = sx + Math.cos(a) * 300; ey = sy + Math.sin(a) * 300;
  return [ex, ey, ex + Math.cos(b) * 290, ey + Math.sin(b) * 290, p[4] + b - b0];
}
function lengan(c, k, p, sisi, s, benda, depanSaja) { // depanSaja: hanya lengan bawah dan tangan (di depan wajah atau kerudung); 'isi': warnanya saja, sekitar siku
  const sx = sisi * 200, sy = -1212, [ex, ey, hx, hy, putar] = ayun(siku(sx, sy, p[0], p[1] + s.goyang * sisi * 5, 300, p[5] ?? 290, p[2]), sx, sy, sisi, p, s, benda);
  const pj = k.lenganPanjang, warna = pj ? k.baju : k.kulit;
  if (depanSaja === true) { const M = c.getTransform(), Y = (Math.round(M.d * (s.pose === 'silang' ? -988 : k.rambut === 'kerudung' ? (s.pose === 'mikir' ? -985 : -1025) : -1200) + M.f) - M.f) / M.d; c.save(); c.beginPath(); c.rect(s.pose === 'silang' ? (Math.round(M.a * -90 + M.e) - M.e) / M.a : -900, -2400, 1800, Y + 2400); c.clip(); } // batas dibulatkan ke piksel: tanpa garis sambungan
  if (benda && depanSaja !== 'isi') { const [m, y] = PUSAT[benda]; c.save(); if (benda === 'uang') { c.translate(hx, hy); c.rotate(putar + 1.5); c.translate(m, y); } else c.translate(hx - Math.sin(putar) * m, hy + Math.cos(putar) * m + y); BENDA[benda](c); c.restore(); } // di belakang jari, supaya terlihat digenggam
  const penuh = ruas([sx, sy], [ex, ey], [hx, hy], pj ? [60, 60, 57, 52, 48] : [58, 54, 51, 47, 36]), n = penuh.length >> 1, potong = (i, j = pj ? -4 : undefined) => penuh.slice(i, j); // pangkal lengan tidak digambar: tertutup bahu baju
  const isi = (r, tambah) => { const area = sapu(c, r, warna, tambah); if (pj && k.motif) motif(c, area, k); };
  const gambar = r => {
    const tgn = () => { c.save(); c.translate(hx, hy); c.rotate(putar); if ((p[3] === 'relaks' && sisi > 0) || (p[3] === 'telapak' && sisi < 0)) c.scale(-1, 1); tangan(c, k, benda ? 'kepal' : p[3]); c.restore(); };
    if (pj) tgn(); sapu(c, r, G, L); if (!pj) tgn(); isi(r);
    if (pj && p[3] !== 'tutup') { c.save(); c.translate(hx, hy); c.rotate(Math.atan2(hy - ey, hx - ex)); P(c, 'M-34 -53 C-26 -20 -26 20 -34 53 L6 55 C16 20 16 -20 6 -55 Z', gelap(k.baju, .9), 1); c.restore(); }
  };
  if (depanSaja === 'isi') { isi(potong(n, n + 14), -3); return; }
  if (depanSaja) { gambar(potong(n)); c.restore(); return; }
  gambar(potong(11)); const area = lenganBaju(c, k, sx, sy, ex, ey, sisi, p[3] === 'telapak' ? 156 : 176, Math.hypot(hx - sx, hy - sy) < 100 ? 52 : 78); // terlipat penuh: lengan bajunya ramping, tidak mencuat di balik lengan bawah. Tangan terangkat: ujung lengan baju tidak menyentuh lengan bawah yang tertekuk
  if (Math.hypot(hx - sx, hy - sy) < 330) { c.save(); c.clip(area); gambar(potong(n + 6)); c.restore(); isi(potong(n + 8, n + 14), -3); } // terlipat: lengan bawah menutup lengan baju, hanya di dalam bentuk lengan baju
}
function lenganBaju(c, k, sx, sy, ex, ey, sisi, pendek, lebar) { // dari pangkal leher, turun di bahu, melebar ke ujung lengan; lengan panjang: bahunya saja
  const pj = k.lenganPanjang, a = Math.atan2(ey - sy, ex - sx), dx = Math.cos(a), dy = Math.sin(a), o = sisi > 0 ? 1 : -1, nx = dy * o, ny = -dx * o; // n = sisi luar lengan
  const q = pj ? 150 : pendek, u = pj ? 62.5 : lebar, v = pj ? 62.5 : 78, T = (m, l) => [sx + dx * m + nx * l, sy + dy * m + ny * l].map(v => v.toFixed(1)).join(' ');
  const atas = `M${sisi * 96} -1318 C${sisi * 150} -1300 ${T(-62, 62)} ${T(4, 72)} C${T(60, pj ? 78 : u)} ${T(q - 60, pj ? u + 6 : u - 2)} ${T(q, u)}`, ujung = pj ? `L${T(q, -v)}` : `C${T(q + 16, u * .4)} ${T(q + 16, -v * .4)} ${T(q, -v)}`, dalam = pj ? `L${T(80, -v)}` : `C${T(q - 50, -v + 2)} ${T(120, -72)} ${T(74, -62)}`;
  const B = (m, l) => T(m + L, l + Math.sign(l) * L), isi = new Path2D(`${atas} ${ujung} ${dalam} L${sisi * 140} -1165 L${sisi * 134} -1290 L${sisi * 120} -1306 Z`);
  P(c, isi, k.baju, 0); if (k.motif) motif(c, isi, k);
  garis(c, atas + (pj ? ` M${T(q, -v)}` : ` ${ujung}`) + ` ${dalam}`, 1);
  return new Path2D(`M${T(-62, 62 + L)} L${B(4, 72)} L${B(60, 78)} L${B(q, u)} ${pj ? '' : `L${B(q + 14, 0)}`} L${B(q, -v)} L${B(74, -62)} L${T(-62, -62 - L)} Z`);
}
const KAWUNG = new Path2D(); // batik kawung sederhana; satu pola untuk badan dan lengan, jadi menyambung
for (let y = -1340; y < -560; y += 92) for (let x = -888; x < 900; x += 92) for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + Math.PI / 4, px = x + (Math.round(y / 92) & 1) * 46 + Math.cos(a) * 20, py = y + Math.sin(a) * 20; KAWUNG.moveTo(px + Math.cos(a) * 17, py + Math.sin(a) * 17); KAWUNG.ellipse(px, py, 17, 8, a, 0, TAU); }
function motif(c, area, k) { c.save(); c.clip(area); c.fillStyle = k.motif; c.fill(KAWUNG); c.restore(); }

// ---------- badan ----------
function kaki(c, k, s) {
  const am = s.jalan ? s.langkah ?? 1 : 0, j = Math.sin(s.jalan * TAU || 0) * am, pj = k.celana === 'panjang', rok = k.celana === 'rok', warna = k.warnaCelana;
  if (pj) garis(c, 'M-208 -800 L-195 -690 M208 -800 L195 -690 M-100 -640 L0 -610 L100 -640', 2);
  for (const i of [-1, 1]) {
    const px = i * (100 - 35 * am), ay = j * i * (rok ? .2 : .3), kx = px + Math.sin(ay) * 350, fx = px + Math.sin(ay) * 640 + i * 14 * (1 - am), fy = -46 - Math.max(0, Math.cos(s.jalan * TAU || 0) * i) * 46 * am - turun(s);
    const r = ruas([pj ? i * 97 : px, PINGGUL_Y + 40], [kx, -370], [fx, fy + (pj ? 4 : -10)], pj ? [98, 84, 74, 70, 68] : [72, 62, 52, 53, 37]);
    const alas = () => { c.save(); c.translate(fx, fy);
      if (k.alas === 'sepatu') { P(c, 'M-62 -30 C-40 -20 -14 -16 6 -16 C28 -16 44 -22 56 -30 C96 -10 150 -2 154 30 L154 46 L-66 46 C-74 20 -72 -10 -62 -30 Z', '#33343b'); P(c, 'M-68 30 L156 30 L156 48 L-68 48 Z', '#f0efec', .8); garis(c, 'M66 -10 L52 8 M88 -1 L74 16', .8, '#cfcfd2'); }
      else {
        P(c, 'M-64 34 L150 34 L148 50 L-62 50 Z', '#4a5a78', .8);
        P(c, 'M-37 -24 L38 -24 C44 -4 72 2 98 4 C104 -4 122 -4 128 6 C146 6 152 34 134 38 L-46 38 C-58 20 -42 0 -37 -24 Z', k.kulit); garis(c, 'M98 6 C104 12 104 20 100 26 M116 12 C120 18 120 24 117 30', .7);
        garis(c, 'M8 36 C24 14 52 2 82 4 M82 4 C84 14 82 26 78 36', 2.4, '#2f3d57');
      } c.restore(); };
    if (pj) { // satu bentuk utuh sampai keliman, lalu dipotong lengkung
      const h = 68 + L / 2, kel = `C${fx + 30} ${fy + 14} ${fx - 30} ${fy + 14} ${fx - h} ${fy + 4}`;
      alas(); c.save(); c.clip(new Path2D(`M-900 -900 L900 -900 L900 ${fy + 4} L${fx + h} ${fy + 4} ${kel} L-900 ${fy + 4} Z`)); sapu(c, r, G, L); sapu(c, r, warna); c.restore(); garis(c, `M${fx + h} ${fy + 4} ${kel}`);
    } else {
      c.save(); c.beginPath(); c.rect(-900, rok ? -700 : -470, 1800, 900); c.clip(); // kulit paha tidak pernah mengintip dari selangkangan celana
      sapu(c, r, G, L); if (k.alas !== 'sepatu') alas(); sapu(c, r, k.kulit); if (k.alas === 'sepatu') alas(); c.restore();
      if (!rok) { garis(c, `M${kx - 20} -352 C${kx - 4} -340 ${kx + 16} -342 ${kx + 28} -354`, .7);
        const d = px + Math.sin(ay) * 298 - i * 100, t = `M${i * 222} -800 L${i * 238 + d} -432 C${i * 170 + d} -416 ${i * 80 + d} -416 ${i * 22 + d} -430 L0 -600`; P(c, t + ` L${-i * 20} -620 L${-i * 20} -800 Z`, warna, 0); garis(c, t); }
    }
  }
  if (rok) { P(c, 'M-226 -790 C-270 -520 -286 -280 -290 -96 C-120 -66 120 -66 290 -96 C286 -280 270 -520 226 -790 Z', warna); garis(c, 'M-110 -500 C-124 -360 -130 -230 -130 -100 M90 -540 C108 -380 116 -240 116 -96', .8, gelap(warna, .62)); }
  else if (pj) P(c, 'M-208 -800 L208 -800 L195 -690 L100 -640 L0 -610 L-100 -640 L-195 -690 Z', warna, 0);
}
const turun = s => s.jalan ? 18 * Math.sin(s.jalan * TAU) ** 2 * (s.langkah ?? 1) : 0; // badan turun sedikit saat kaki melebar; telapak tetap di lantai
function badan(c, k) {
  P(c, 'M-96 -1318 C-60 -1352 60 -1352 96 -1318 C70 -1206 -70 -1206 -96 -1318 Z', gelap(k.baju, .6));
  P(c, 'M-72 -1390 L-72 -1280 C-60 -1210 60 -1210 72 -1280 L72 -1390 Z', k.kulitGelap);
  const t = new Path2D('M-96 -1318 C-146 -1300 -200 -1270 -226 -1210 C-224 -1060 -222 -900 -236 -752 C-120 -728 120 -728 236 -752 C222 -900 224 -1060 226 -1210 C200 -1270 146 -1300 96 -1318 C70 -1232 -70 -1232 -96 -1318 Z');
  P(c, t, k.baju, 0); if (k.motif) motif(c, t, k);
  c.save(); c.clip(t); P(c, 'M-300 -1300 L-190 -1300 C-196 -1100 -170 -900 -150 -700 L-300 -700 Z', 'rgba(0,0,0,.13)', 0); P(c, 'M130 -1010 C60 -960 -40 -940 -120 -950 C-30 -920 80 -930 130 -1010 Z M190 -880 C110 -830 0 -810 -90 -820 C20 -786 130 -800 190 -880 Z', gelap(k.baju, .78), 0); c.restore();
  garis(c, 'M96 -1318 C70 -1232 -70 -1232 -96 -1318 M-226 -1210 C-224 -1060 -222 -900 -236 -752 C-120 -728 120 -728 236 -752 C222 -900 224 -1060 226 -1210'); // tanpa garis bahu: itu milik lengan baju
  if (!k.kerah) garis(c, 'M-116 -1310 C-86 -1206 86 -1206 116 -1310', .9);
  if (k.celemek) for (const i of [-1, 1]) P(c, `M${i * 140} -1130 L${i * 114} -1306 L${i * 92} -1290 L${i * 112} -1130 Z`, gelap(k.celemek, .8));
  if (k.kerah) P(c, 'M-96 -1318 L-128 -1282 L-46 -1196 L0 -1240 L46 -1196 L128 -1282 L96 -1318 C70 -1240 -70 -1240 -96 -1318 Z', gelap(k.baju, .9)), garis(c, 'M0 -1236 L0 -742', .8);
  if (k.celemek) { P(c, 'M-140 -1130 L140 -1130 L176 -960 L214 -620 C80 -596 -80 -596 -214 -620 L-176 -960 Z', k.celemek); P(c, 'M-86 -880 L86 -880 L78 -748 L-78 -748 Z', gelap(k.celemek, .9), .8); }
}

// warna yang nyaris hitam dinaikkan sedikit, supaya garis hitam di atasnya (lengan, lipatan, jumbai) tetap terlihat
const tampak = hex => { hex = gelap(hex, 1); const v = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16)), naik = 42 - Math.max(...v); return naik > 0 ? '#' + v.map(n => (n + naik).toString(16).padStart(2, '0')).join('') : hex; };
const BAWAAN = { kulit: '#efcfb2', wajah: 'bulat', rambut: 'rapi', warnaRambut: '#2a2928', baju: '#6d7484', celana: 'pendek', warnaCelana: '#7d7a68', alas: 'sandal', mata: 'bulat' };
// s: { x, y, skala, hadap, ekspresi, mulut, kedip, lirik, pose, benda, miring, naik, goyang, napas, jalan, t }   zoom: skala kamera (untuk tebal garis)
export function gambarKarakter(c, rupa, s, zoom = 1) {
  const k = { ...BAWAAN, ...rupa }; for (const n of ['baju', 'celemek', 'warnaCelana', 'warnaRambut', 'warnaTopi']) if (k[n]) k[n] = tampak(k[n]); k.kulitGelap ||= gelap(k.kulit, [.97, .89, .79]); k.warnaBulu = k.rambut === 'kerudung' ? '#2a2928' : k.warnaRambut; const z = s.skala * zoom;
  L = Math.max(5, 2.3 / z);                          // wide: garis tidak pernah di bawah 2,3 px
  c.save(); c.lineCap = c.lineJoin = 'round'; c.translate(s.x, s.y); c.scale(s.skala * s.hadap, s.skala);
  if (s.benda && (s.pose === 'silang' || s.benda === 'tas' && /mikir|angkat/.test(s.pose))) s = { ...s, pose: 'pegang' }; // tas tidak masuk akal di pose itu; tangan bersedekap tidak memegang apa pun
  const pose = POSE[s.pose] || POSE.turun, keKepala = () => { c.translate(0, LEHER_Y + s.naik); c.rotate(s.miring); c.translate(0, KEPALA_Y - LEHER_Y); }, kep = () => { c.save(); keKepala(); };
  c.save(); c.translate(0, turun(s));
  kep(); rambutBelakang(c, k); c.restore();
  const tubuh = () => { kaki(c, k, s); c.save(); c.translate(0, PINGGUL_Y); c.scale(1, 1 + s.napas); c.translate(0, -PINGGUL_Y); badan(c, k); c.restore(); }, m = luwes(s);
  tubuh();
  if (m && pose.d[3] === 'relaks' && !s.benda) { // berjalan: lengan jauh di belakang badan. Badan digambar ulang di atasnya dari ketiak ke bawah; batasnya bergeser ke luar (dibulatkan ke piksel), jadi urutan tidak meloncat
    const M = c.getTransform(), X = (Math.round(M.a * (100 + 300 * Math.min(1, m * 2)) + M.e) - M.e) / M.a;
    lengan(c, k, pose.d, 1, s, null); c.save(); c.beginPath(); c.rect(-900, -1180, 900 + X, 1320); c.clip(); tubuh(); c.restore(); lengan(c, k, pose.b, -1, s, null);
  } else if (s.pose === 'silang') { lengan(c, k, k.rambut === 'kerudung' ? [0, -1002, -1, 'tutup', 0, 228] : pose.d, 1, s, null); lengan(c, k, pose.b, -1, s, null); } // bersedekap: lengan b di atas; di bawah kerudung tangan d tersembunyi penuh
  else { lengan(c, k, pose.b, -1, s, null); lengan(c, k, pose.d, 1, s, s.benda); }
  kep(); kepala(c, k, s); c.restore();
  if (s.pose === 'mikir' || s.pose === 'angkat') lengan(c, k, pose.d, 1, s, s.benda, true); if (s.pose === 'angkat' || s.pose === 'silang' && k.rambut === 'kerudung') lengan(c, k, pose.b, -1, s, null, true);
  if (k.rambut === 'kerudung' && s.pose === 'angkat') { // siku di luar kain kerudung digambar utuh lagi, lalu sambungannya ditutup: potongan lengan depan tidak kelihatan
    const M = c.getTransform(), luar = new Path2D(KERUDUNG); luar.rect(-3000, -3000, 6000, 6000); c.save(); c.beginPath(); c.rect(-900, (Math.round(M.d * -1085 + M.f) - M.f) / M.d, 1800, 900); c.clip();
    keKepala(); c.translate(0, 100); c.scale(1.006, 1.006); c.translate(0, -100); c.clip(luar, 'evenodd'); c.setTransform(M); lengan(c, k, pose.b, -1, s, null); lengan(c, k, pose.d, 1, s, s.benda); c.restore();
    lengan(c, k, pose.b, -1, s, null, 'isi'); lengan(c, k, pose.d, 1, s, s.benda, 'isi');
  }
  c.restore(); c.restore();
}
