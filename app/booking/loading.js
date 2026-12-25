export default function Loading() {
  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-6 px-[5%] py-12" aria-busy="true">
      <h1 className="text-5xl font-extrabold">Booking</h1>
      <p role="status" className="text-tinta/70">
        Memuat halaman booking...
      </p>
      <div className="flex flex-col gap-3">
        {[1, 2, 3].map((n) => (
          <div key={n} className="h-16 animate-pulse rounded-2xl bg-tinta/10" />
        ))}
      </div>
    </div>
  );
}