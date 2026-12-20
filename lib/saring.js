// Menyaring daftar layanan di browser, dipakai oleh live search.
// daftar : [{ nama, kategori: ['Grooming', ...], ... }]
// cari   : kata yang diketik (boleh sebagian, huruf besar kecil dianggap sama)
// kategori : nama satu kategori, atau '' untuk semua
export function saringLayanan(daftar, cari, kategori) {
  const kunci = cari.trim().toLowerCase();

  return daftar.filter((l) => {
    if (kategori && !l.kategori.includes(kategori)) return false;
    if (!kunci) return true;
    return (
      l.nama.toLowerCase().includes(kunci) ||
      l.kategori.some((k) => k.toLowerCase().includes(kunci))
    );
  });
}