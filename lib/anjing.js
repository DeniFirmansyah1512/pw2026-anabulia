// Mengambil data ras anjing dari TheDogAPI. File ini hanya boleh dipakai di server,
// karena memakai kunci API rahasia dari environment variable.
const ALAMAT = 'https://api.thedogapi.com/v1/breeds';

// Hanya kolom yang dipakai halaman yang diambil, dan kolom yang tidak tersedia
// (misalnya berat, tinggi, atau umur pada paket gratis) menjadi null.
function rapikan(b) {
  return {
    id: String(b.id),
    nama: String(b.name ?? 'Tanpa nama'),
    kelompok: b.breed_group || null,
    asal: b.origin || null,
    temperamen: b.temperament || null,
    umur: b.life_span || null,
    berat: b.weight?.metric ? `${b.weight.metric} kg` : null,
    tinggi: b.height?.metric ? `${b.height.metric} cm` : null,
    gambar: b.image?.url || null,
  };
}

export async function ambilRas() {
  const kunci = process.env.DOG_API_KEY;
  if (!kunci) throw new Error('DOG_API_KEY belum diisi.');

  const respons = await fetch(ALAMAT, {
    headers: { 'x-api-key': kunci },
    // Disimpan 1 jam supaya jatah permintaan API tidak habis oleh setiap pengunjung.
    next: { revalidate: 3600 },
  });
  if (!respons.ok) throw new Error(`TheDogAPI membalas status ${respons.status}.`);

  const data = await respons.json();
  if (!Array.isArray(data)) throw new Error('Format balasan TheDogAPI tidak dikenali.');
  return data.map(rapikan);
}