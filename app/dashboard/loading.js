export default function Loading() {
  return (
    <div className="flex flex-col gap-6" aria-busy="true">
      <p role="status" className="sr-only">
        Memuat data dashboard...
      </p>
      <div className="h-10 w-1/3 animate-pulse rounded bg-tinta/10" />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[1, 2, 3, 4].map((n) => (
          <div key={n} className="h-28 animate-pulse rounded-3xl bg-tinta/10" />
        ))}
      </div>
      <div className="flex flex-col gap-3">
        {[1, 2, 3, 4, 5].map((n) => (
          <div key={n} className="h-12 animate-pulse rounded bg-tinta/10" />
        ))}
      </div>
    </div>
  );
}