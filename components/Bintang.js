// Menampilkan rating sebagai bintang, misalnya 4 -> ★★★★☆
export default function Bintang({ nilai }) {
  const bulat = Math.max(0, Math.min(5, Math.round(nilai)));
  return (
    <span role="img" aria-label={`Rating ${nilai} dari 5`} className="text-xl text-biru">
      {'★'.repeat(bulat)}
      {'☆'.repeat(5 - bulat)}
    </span>
  );
}