export default function HomeLoading() {
  return (
    <div className="flex flex-col gap-16 py-12 sm:py-20 animate-pulse" aria-busy="true" aria-label="Memuat halaman utama">
      {/* Hero Section Skeleton */}
      <section className="mx-auto w-full max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <div className="mx-auto h-10 w-3/4 rounded-2xl bg-zinc-200 dark:bg-zinc-800 sm:h-14" />
        <div className="mx-auto mt-3 h-10 w-1/2 rounded-2xl bg-zinc-200 dark:bg-zinc-800 sm:h-14" />
        <div className="mx-auto mt-6 h-5 w-5/6 rounded-lg bg-zinc-200/80 dark:bg-zinc-800/80" />
        <div className="mx-auto mt-2 h-5 w-2/3 rounded-lg bg-zinc-200/80 dark:bg-zinc-800/80" />
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4 sm:gap-x-6">
          <div className="h-11 w-36 rounded-full bg-zinc-200 dark:bg-zinc-800" />
          <div className="h-11 w-32 rounded-full bg-zinc-200 dark:bg-zinc-800" />
          <div className="h-6 w-28 rounded-lg bg-zinc-200/80 dark:bg-zinc-800/80" />
        </div>
      </section>

      {/* Featured Projects Section Skeleton */}
      <section className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between border-b border-zinc-200 pb-6 dark:border-zinc-800">
          <div className="h-8 w-56 rounded-lg bg-zinc-200 dark:bg-zinc-800" />
          <div className="h-5 w-28 rounded-lg bg-zinc-200 dark:bg-zinc-800" />
        </div>

        <div className="mt-8 grid gap-8 sm:grid-cols-2">
          {[0, 1].map((item) => (
            <div
              key={item}
              className="flex flex-col overflow-hidden rounded-3xl border border-zinc-200/80 bg-white p-6 dark:border-zinc-800/80 dark:bg-zinc-900/50"
            >
              <div className="-mx-6 -mt-6 mb-5 aspect-video bg-zinc-200 dark:bg-zinc-800" />
              <div className="h-5 w-24 rounded-full bg-zinc-200 dark:bg-zinc-800" />
              <div className="mt-4 h-6 w-3/4 rounded-lg bg-zinc-200 dark:bg-zinc-800" />
              <div className="mt-3 space-y-2">
                <div className="h-4 w-full rounded bg-zinc-200/80 dark:bg-zinc-800/80" />
                <div className="h-4 w-5/6 rounded bg-zinc-200/80 dark:bg-zinc-800/80" />
              </div>
              <div className="mt-6 flex items-center justify-between">
                <div className="h-4 w-28 rounded bg-zinc-200 dark:bg-zinc-800" />
                <div className="flex gap-3">
                  <div className="h-4 w-12 rounded bg-zinc-200/80 dark:bg-zinc-800/80" />
                  <div className="h-4 w-10 rounded bg-zinc-200/80 dark:bg-zinc-800/80" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
