// Pemeriksa bug: node periksa.mjs [film.mp4]   (LIB = folder lemo-opuscar). Tanpa film: naskah & tata letak saja.
import { execFileSync, spawnSync } from 'child_process'; import fs from 'fs'; import os from 'os'; import path from 'path'; import { fileURLToPath, pathToFileURL } from 'url';
const SINI = path.dirname(fileURLToPath(import.meta.url)), film = process.argv[2], salah = [];
if (film && !fs.existsSync(film)) { console.error(`${film} tidak ditemukan`); process.exit(1); }
const { openDemo, closeServer } = await import(pathToFileURL(path.join(process.env.LIB || path.join(os.homedir(), 'lemo-opuscar'), 'core/render/page.mjs')));
const b = await openDemo(SINI, { w: 1080, h: 1920 }), hal = b.page || b; const r = await hal.evaluate(() => window.PERIKSA()); salah.push(...r.salah);
await (b.browser || hal.context().browser()).close(); closeServer();
if (film) periksaFilm();
console.log(salah.length ? 'ADA MASALAH:\n- ' + salah.join('\n- ') : `LOLOS: ${r.potong.length} adegan, tidak ada masalah`); process.exit(salah.length ? 1 : 0);

function periksaFilm() {
  let p; try { p = JSON.parse(execFileSync('ffprobe', ['-v', 'error', '-show_streams', '-show_format', '-of', 'json', film])); } catch { return salah.push('berkas film rusak, tidak bisa dibaca'); }
  const v = p.streams.find(s => s.codec_type === 'video'), a = p.streams.find(s => s.codec_type === 'audio'), beda = d => !(Math.abs(d - r.dur) <= .15);
  if (!v) return salah.push('tidak ada gambar'); if (!a) salah.push('tidak ada suara');
  if (v.width !== 1080 || v.height !== 1920) salah.push(`ukuran ${v.width}x${v.height}, seharusnya 1080x1920`); if (v.r_frame_rate !== '30/1') salah.push(`fps ${v.r_frame_rate}, seharusnya 30`);
  // pic_th .9: caption putih di atas layar hitam tetap terhitung hitam; d .03: satu frame pun ketahuan
  const log = spawnSync('ffmpeg', ['-hide_banner', '-i', film, '-vf', 'blackdetect=d=0.03:pic_th=0.9:pix_th=0.08,freezedetect=n=0.0003:d=0.8', ...(a ? ['-af', 'silencedetect=n=-55dB:d=1.2,ebur128'] : []), '-f', 'null', '-'], { encoding: 'utf8', maxBuffer: 1e9 }).stderr;
  const gambar = +[...log.matchAll(/frame=\s*(\d+)/g)].pop()?.[1] / 30;       // yang benar-benar terbaca, bukan yang ditulis di kepala berkas
  if (beda(gambar)) salah.push(`gambar ${gambar.toFixed(2)} detik, beda dengan jadwal ${r.dur.toFixed(2)}`); if (a && beda(a.duration)) salah.push(`suara ${(+a.duration).toFixed(2)} detik, beda dengan jadwal ${r.dur.toFixed(2)}`);
  for (const m of log.matchAll(/black_start:([\d.]+)/g)) salah.push(`layar hitam di detik ${m[1]}`); for (const m of log.matchAll(/freeze_start: ([\d.]+)/g)) salah.push(`gambar membeku mulai detik ${m[1]}`); for (const m of log.matchAll(/silence_start: ([\d.]+)/g)) salah.push(`suara hilang mulai detik ${m[1]}`);
  const I = +log.match(/I:\s+(-?[\d.]+) LUFS\s+Threshold/)?.[1]; if (a && !(I > -15.2 && I < -12.8)) salah.push(`kekerasan suara ${I} LUFS, seharusnya sekitar -14`);
  console.log(`film: ${gambar.toFixed(2)} detik, ${v.width}x${v.height}, ${a ? I + ' LUFS' : 'tanpa suara'}`);
}
