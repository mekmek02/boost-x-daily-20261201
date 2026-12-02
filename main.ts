// Entri boost-posts make.fun: salin POSTS.json dari root repo ke direktori output.
// Dibaca dari MAKEFUN_BOT_DIR (default "."), ditulis ke MAKEFUN_OUTPUT_DIR (default "out").
// Isi output byte-identik dengan sumber, jadi setiap run menghasilkan file yang sama.
// Node 22, standard library saja. Keluar 0 kalau berhasil, 1 kalau POSTS.json tak terbaca.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '.';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? 'out';
const SOURCE = join(BOT_DIR, 'POSTS.json');
const TARGET = join(OUTPUT_DIR, 'POSTS.json');

mkdirSync(OUTPUT_DIR, { recursive: true });

let data: Buffer;
try {
  data = readFileSync(SOURCE);
} catch (err) {
  console.error(`POSTS.json tidak bisa dibaca dari ${SOURCE}: ${(err as Error).message}`);
  process.exit(1);
}

const posts = JSON.parse(data.toString('utf8'));
if (!Array.isArray(posts.posts) || posts.posts.length === 0) {
  console.error('POSTS.json tidak berisi daftar posts yang valid.');
  process.exit(1);
}

writeFileSync(TARGET, data);
// Byte yang ditulis sama persis dengan sumber — tidak ada penulisan ulang atau format ulang.
console.log(`Menyalin ${posts.posts.length} post ke ${TARGET}.`);
