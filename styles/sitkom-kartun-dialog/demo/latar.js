// Latar sitkom: digambar dalam koordinat adegan 1080x1920 (lantai mulai y=1130, telapak kaki pemain di y=1290).
// Warna sengaja lebih pucat dan garisnya lebih lunak daripada karakter. "depan" = benda di depan pemain ber-lapis "belakang".
import { mulberry } from '/core/lib.js';
const kotak = (c, x, y, w, h, f, s = '#5b4634', lw = 4, r = 4) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (lw) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const jalur = (c, d, f, s = '#5b4634', lw = 4) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (lw) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(p); } };
const pilih = (r, a) => a[Math.floor(r() * a.length)];
const tulis = (c, t, x, y, px, w = '#4a3a2c', rot = 0) => { c.save(); c.translate(x, y); c.rotate(rot); c.font = `800 ${px}px Komik`; c.textAlign = 'center'; c.fillStyle = w; c.fillText(t, 0, 0); c.restore(); };
const lantai = (c, w, w2, y = 1130, r = mulberry(5)) => { c.fillStyle = w; c.fillRect(-200, y, 1500, 1000); c.strokeStyle = w2; c.lineWidth = 5; c.lineCap = 'round'; for (let i = 0; i < 26; i++) { const x = r() * 1080, yy = y + 60 + r() * 720; c.beginPath(); c.moveTo(x, yy); c.quadraticCurveTo(x + 14, yy - 4, x + 26 + r() * 22, yy); c.stroke(); } };

function rakWarung(c) {
  const r = mulberry(11), g = '#8d7258';
  c.fillStyle = '#cdb497'; c.fillRect(-200, -200, 1500, 1400);
  for (let y = 60; y < 1130; y += 236) { // papan rak + isi
    c.fillStyle = '#b3947350'; c.fillRect(-200, y - 206, 1500, 206);
    let x = -30; while (x < 1100) {
      const j = Math.floor(r() * 4), w = [54, 88, 74, 66][j] + r() * 14, h = [150, 96, 120, 134][j], col = pilih(r, ['#cf8f7c', '#9bb58d', '#d9bd7c', '#93aebd', '#bfa0b8', '#d8a878']);
      if (j === 0) { jalur(c, `M${x + 16} ${y} L${x + 12} ${y - h + 50} Q${x + 14} ${y - h + 30} ${x + 22} ${y - h + 22} L${x + 22} ${y - h} L${x + w - 22} ${y - h} L${x + w - 22} ${y - h + 22} Q${x + w - 14} ${y - h + 30} ${x + w - 12} ${y - h + 50} L${x + w - 16} ${y} Z`, col, g, 3); kotak(c, x + 14, y - 84, w - 28, 34, '#eee3d0', g, 2, 2); }
      else if (j === 1) { kotak(c, x, y - h, w, h, col, g, 3); kotak(c, x + 10, y - h + 22, w - 20, 34, '#efe5d3', g, 2, 3); }
      else if (j === 2) { jalur(c, `M${x + 4} ${y} L${x} ${y - h + 10} L${x + 8} ${y - h} L${x + w - 8} ${y - h} L${x + w} ${y - h + 10} L${x + w - 4} ${y} Z`, col, g, 3); c.fillStyle = '#f0e6d4'; c.beginPath(); c.ellipse(x + w / 2, y - h / 2, w * .3, 24, 0, 0, 7); c.fill(); }
      else { kotak(c, x, y - h, w, h, '#dfe6e2', g, 3, 12); kotak(c, x + 4, y - h - 14, w - 8, 20, col, g, 3, 4); for (let q = 0; q < 6; q++) { c.fillStyle = col; c.beginPath(); c.arc(x + 16 + r() * (w - 32), y - 16 - r() * 60, 11, 0, 7); c.fill(); } }
      x += w + 8 + (r() < .16 ? 40 : 0);
    }
    kotak(c, -200, y, 1500, 24, '#a98865', '#6e5540', 4, 0);
  }
  for (const x of [-10, 520, 1046]) kotak(c, x, -200, 26, 1330, '#a07f5d', '#6e5540', 4, 0);
  for (let i = 0; i < 6; i++) { const x = 60 + i * 54; for (let q = 0; q < 5; q++) kotak(c, x + (q & 1) * 2, 44 * q - 30, 44, 44, ['#d3a06f', '#a9b98a', '#c98a86'][i % 3], g, 2.5, 2); }
}
export const LATAR = {
  warung: {
    belakang(c) {
      rakWarung(c); lantai(c, '#b9b1a4', '#9d9588'); kotak(c, -200, 1118, 1500, 16, '#8f7354', '#6e5540', 4, 0);
      c.save(); c.translate(196, 392); c.rotate(-.04); kotak(c, -128, -84, 256, 168, '#f6efdf', '#6a5a48', 4, 4); tulis(c, 'ADA WIFI', 0, -14, 42, '#b04a3a'); tulis(c, '*syarat berlaku', 0, 42, 26, '#6a5a48'); c.fillStyle = '#d9c06a'; c.fillRect(-30, -100, 60, 28); c.restore();
    },
    depan(c) { // meja kasir, menutup separuh bawah pemain "belakang"
      const g = '#4a3628';
      kotak(c, 604, 1010, 560, 290, '#b07b4d', g, 5, 6); for (const x of [640, 790, 940]) kotak(c, x, 1068, 126, 190, '#a06d42', g, 4, 6);
      kotak(c, 576, 966, 600, 50, '#c99663', g, 5, 8);
      kotak(c, 948, 850, 96, 116, 'rgba(226,236,236,.86)', g, 4, 16); kotak(c, 942, 828, 108, 28, '#c4594a', g, 4, 6); const r = mulberry(3); for (let i = 0; i < 13; i++) { c.fillStyle = pilih(r, ['#e0a54e', '#cf6f5c', '#7fa66c']); c.beginPath(); c.arc(970 + r() * 54, 950 - r() * 60, 11, 0, 7); c.fill(); }
      c.fillStyle = 'rgba(0,0,0,.13)'; c.fillRect(604, 1016, 560, 16);
    },
  },
  teras: {
    belakang(c) {
      const g = '#54483c', r = mulberry(8); const lg = c.createLinearGradient(0, 0, 0, 900); lg.addColorStop(0, '#a9cfe6'); lg.addColorStop(1, '#d8e9ef'); c.fillStyle = lg; c.fillRect(-200, -200, 1500, 1400);
      c.fillStyle = 'rgba(255,255,255,.85)'; for (const [x, y, s] of [[170, 190, 1], [470, 90, .7]]) for (const [a, b, q] of [[0, 0, 46], [52, -20, 56], [108, 0, 44]]) { c.beginPath(); c.arc(x + a * s, y + b * s, q * s, 0, 7); c.fill(); }
      c.fillStyle = '#9cc27e'; c.strokeStyle = '#7ea263'; c.lineWidth = 5; c.beginPath(); c.moveTo(-200, 960); for (let x = -200; x < 1300; x += 84) c.arc(x + 42, 800 + r() * 40, 46 + r() * 12, Math.PI, 0); c.lineTo(1300, 960); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = '#b5d58d'; c.fillRect(-200, 930, 1500, 210);
      for (let x = 380; x < 1300; x += 74) jalur(c, `M${x} 960 L${x} 770 L${x + 27} 738 L${x + 54} 770 L${x + 54} 960 Z`, '#d8c3a0', g, 4); kotak(c, 360, 830, 960, 28, '#c4ab84', g, 4, 0);
      for (const x of [560, 1010]) kotak(c, x, 380, 22, 700, '#8f7358', g, 4, 6); jalur(c, 'M571 410 Q796 462 1021 410', null, '#6e6256', 5); // jemuran
      for (const [x, w, h, col] of [[628, 92, 150, '#cf8f7c'], [742, 74, 118, '#93aebd'], [838, 110, 134, '#d9bd7c']]) { jalur(c, `M${x} 432 L${x + w} 432 L${x + w - 4} ${432 + h} Q${x + w / 2} ${444 + h} ${x + 4} ${432 + h} Z`, col, g, 4); kotak(c, x + 8, 420, 9, 26, '#b0553f', g, 2, 2); kotak(c, x + w - 18, 420, 9, 26, '#b0553f', g, 2, 2); }
      kotak(c, -200, 330, 560, 810, '#dfe8d6', g, 5, 0); kotak(c, 70, 560, 210, 570, '#8a6a4e', g, 5, 4); for (const y of [592, 850]) kotak(c, 98, y, 154, 226, '#9d7b5c', g, 4, 4); c.fillStyle = '#e2c25c'; c.beginPath(); c.arc(258, 846, 11, 0, 7); c.fill();
      kotak(c, -200, 292, 620, 44, '#9a7355', g, 5, 4); jalur(c, 'M-200 292 L-200 130 L330 130 L432 292 Z', '#b97f6a', g, 5); for (let y = 172; y < 290; y += 40) jalur(c, `M-60 ${y} q22 22 44 0 t44 0 t44 0 t44 0 t44 0 t44 0 t44 0`, null, '#99614f', 4);
      lantai(c, '#d9bfa6', '#b89c82', 1120); kotak(c, -200, 1100, 590, 44, '#b9b5ad', g, 4, 2);
      c.strokeStyle = '#7ea263'; c.lineWidth = 6; for (const [x, y] of [[120, 1190], [560, 1168], [900, 1560], [210, 1640]]) for (const a of [-22, -8, 8, 22]) { c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + a * .4, y - 16, x + a, y - 28); c.stroke(); }
    }, depan() {},
  },
};
