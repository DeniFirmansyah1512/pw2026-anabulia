
const FAKTOR = {
  hari: 1440,
  jam: 60,
  menit: 1,
};

const MAKSIMAL = 365 * 1440;

export function bacaDurasi(input) {
  const teks = String(input ?? "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");

  if (!teks || teks.length > 80) return null;

  const lengkap = /^\d+$/.test(teks)
    ? teks + " menit"
    : teks;

  const pola =
    /^\d+ (?:hari|jam|menit)(?: \d+ (?:hari|jam|menit)){0,2}$/;

  if (!pola.test(lengkap)) return null;

  let durasi = 0;
  const dipakai = new Set();
  const label = [];

  for (const [, angka, satuan] of lengkap.matchAll(
    /(\d+) (hari|jam|menit)/g
  )) {
    const jumlah = Number(angka);

    if (
      !Number.isSafeInteger(jumlah) ||
      jumlah < 1 ||
      dipakai.has(satuan)
    ) {
      return null;
    }

    dipakai.add(satuan);
    durasi += jumlah * FAKTOR[satuan];

    if (
      !Number.isSafeInteger(durasi) ||
      durasi > MAKSIMAL
    ) {
      return null;
    }

    label.push(jumlah + " " + satuan);
  }

  return {
    durasi,
    durasiTeks: label.join(" "),
  };
}

export function tampilkanDurasi(durasi, durasiTeks) {
  const hasil = bacaDurasi(durasiTeks);
  const total = Number(durasi);

  if (hasil && hasil.durasi === total) {
    return hasil.durasiTeks;
  }

  if (!Number.isSafeInteger(total) || total < 1) {
    return "-";
  }

  const hari = Math.floor(total / 1440);
  const jam = Math.floor((total % 1440) / 60);
  const menit = total % 60;

  return [
    hari && hari + " hari",
    jam && jam + " jam",
    menit && menit + " menit",
  ]
    .filter(Boolean)
    .join(" ");
}
