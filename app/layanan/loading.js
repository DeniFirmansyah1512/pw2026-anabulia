export default function Loading() {
  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-6 px-[5%] py-12" aria-busy="true">
      <h1 className="text-5xl font-extrabold">Layanan</h1>
      <p role="status" className="text-tinta/70">
        Memuat layanan...
      </p>
      <div className="flex flex-col gap-4">
        {[1, 2, 3, 4].map((n) => (
          <div key={n} className="flex animate-pulse items-center gap-5 py-3">
            <div className="h-16 w-16 rounded-t-full rounded-b-2xl bg-tinta/10" />
            <div className="flex-1 space-y-3">
              <div className="h-5 w-1/2 rounded bg-tinta/10" />
              <div className="h-4 w-1/3 rounded bg-tinta/10" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}