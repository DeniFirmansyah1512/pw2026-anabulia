export default function Loading() {
  return (
    <div aria-busy="true">
      <p role="status" className="sr-only">
        Memuat beranda...
      </p>
      <div className="animate-pulse bg-biru px-[5%] py-14">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-12">
          <div className="flex min-w-[280px] flex-1 flex-col gap-5">
            <div className="h-14 w-4/5 rounded bg-white/20" />
            <div className="h-14 w-3/5 rounded bg-white/20" />
            <div className="h-5 w-2/3 rounded bg-white/20" />
          </div>
          <div className="aspect-[4/5] w-full max-w-sm rounded-t-full rounded-b-3xl bg-white/20" />
        </div>
      </div>
    </div>
  );
}