export default function Loading() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6 px-[5%] py-12" aria-busy="true">
      <h1 className="text-5xl font-extrabold">Ras anjing</h1>
      <p role="status" className="text-tinta/70">
        Memuat data ras anjing...
      </p>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <div
            key={n}
            className="flex animate-pulse flex-col overflow-hidden rounded-3xl border-2 border-tinta/20"
          >
            <div className="aspect-[4/3] bg-tinta/10" />
            <div className="flex flex-col gap-3 p-5">
              <div className="h-6 w-2/3 rounded bg-tinta/10" />
              <div className="h-4 w-1/2 rounded bg-tinta/10" />
              <div className="h-4 w-full rounded bg-tinta/10" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}