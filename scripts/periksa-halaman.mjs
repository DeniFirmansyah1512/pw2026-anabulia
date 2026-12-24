// Memeriksa semua halaman di folder app: sudah punya metadata, loading, dan error atau belum.
// Jalankan dari folder project dengan: npm run periksa
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative, sep } from 'node:path';

const ROOT = 'app';

function cariHalaman(folder, hasil = []) {
  for (const nama of readdirSync(folder)) {
    const jalur = join(folder, nama);
    if (statSync(jalur).isDirectory()) cariHalaman(jalur, hasil);
    else if (nama === 'page.js') hasil.push(jalur);
  }
  return hasil;
}

// Folder dalam kurung, misalnya (daftar), hanya pengelompokan dan tidak masuk ke alamat.
function alamat(berkas) {
  const bagian = relative(ROOT, dirname(berkas))
    .split(sep)
    .filter((b) => b && !(b.startsWith('(') && b.endsWith(')')));
  return `/${bagian.join('/')}`;
}

// Mencari loading.js atau error.js di folder halaman, lalu di folder-folder di atasnya.
function cariDiAtas(berkas, nama) {
  const asal = dirname(berkas);
  let folder = asal;
  for (;;) {
    if (existsSync(join(folder, nama))) {
      if (folder === asal) return 'sendiri';
      const rel = relative(ROOT, folder).split(sep).join('/');
      return `dari ${rel || 'app'}`;
    }
    if (folder === ROOT) return null;
    folder = dirname(folder);
  }
}

const punyaMetadata = (berkas) =>
  /export\s+(const\s+metadata|(async\s+)?function\s+generateMetadata)/.test(
    readFileSync(berkas, 'utf8'),
  );

const baris = cariHalaman(ROOT)
  .sort()
  .map((berkas) => ({
    alamat: alamat(berkas),
    metadata: punyaMetadata(berkas),
    loading: cariDiAtas(berkas, 'loading.js'),
    error: cariDiAtas(berkas, 'error.js'),
  }));

const kolom = (teks, lebar) => String(teks).padEnd(lebar);
console.log(`${kolom('Halaman', 34)}${kolom('Metadata', 10)}${kolom('Loading', 18)}Error`);
console.log('-'.repeat(78));
for (const b of baris) {
  console.log(
    `${kolom(b.alamat, 34)}${kolom(b.metadata ? 'ada' : 'KURANG', 10)}${kolom(
      b.loading ?? '-',
      18,
    )}${b.error ?? '-'}`,
  );
}

const tanpaMetadata = baris.filter((b) => !b.metadata);
console.log('-'.repeat(78));
console.log(`${baris.length} halaman diperiksa.`);
if (tanpaMetadata.length > 0) {
  console.log(`Belum punya metadata: ${tanpaMetadata.map((b) => b.alamat).join(', ')}`);
  process.exit(1);
}
console.log('Semua halaman sudah punya metadata (title dan description).');