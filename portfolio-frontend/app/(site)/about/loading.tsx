export default function AboutLoading() {
  return (
    <div
      className="mx-auto w-full max-w-5xl px-4 py-12 sm:px-6 lg:px-8 sm:py-16 animate-pulse"
      aria-busy="true"
      aria-label="Memuat halaman tentang saya"
    >
      {/* Header Skeleton */}
      <div className="text-center sm:text-left">
        <div className="mx-auto h-9 w-48 rounded-xl bg-zinc-200 dark:bg-zinc-800 sm:mx-0 sm:h-10" />
        <div className="mt-4 space-y-2 max-w-3xl">
          <div className="h-4 w-full rounded bg-zinc-200/80 dark:bg-zinc-800/80" />
          <div className="h-4 w-4/5 rounded bg-zinc-200/80 dark:bg-zinc-800/80" />
        </div>
      </div>

      <div className="mt-16 grid gap-16 lg:grid-cols-3">
        {/* Timeline Pengalaman Skeleton */}
        <div className="lg:col-span-2">
          <div className="mb-8 border-b border-zinc-200 pb-3 dark:border-zinc-800">
            <div className="h-8 w-56 rounded-lg bg-zinc-200 dark:bg-zinc-800" />
          </div>

          <div className="relative border-l border-zinc-200 pl-6 dark:border-zinc-800 space-y-12">
            {[0, 1, 2].map((item) => (
              <div key={item} className="relative">
                <span className="absolute -left-[31px] top-1 flex h-4 w-4 items-center justify-center rounded-full bg-zinc-200 dark:bg-zinc-800" />
                <div className="flex items-center gap-2">
                  <div className="h-5 w-20 rounded-full bg-zinc-200 dark:bg-zinc-800" />
                  <div className="h-4 w-32 rounded bg-zinc-200/80 dark:bg-zinc-800/80" />
                </div>
                <div className="mt-2 h-6 w-2/3 rounded-lg bg-zinc-200 dark:bg-zinc-800" />
                <div className="mt-2 h-4 w-40 rounded bg-zinc-200/80 dark:bg-zinc-800/80" />
                <div className="mt-3 space-y-2">
                  <div className="h-4 w-full rounded bg-zinc-200/70 dark:bg-zinc-800/70" />
                  <div className="h-4 w-5/6 rounded bg-zinc-200/70 dark:bg-zinc-800/70" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Keahlian / Skills Skeleton */}
        <div>
          <div className="mb-8 border-b border-zinc-200 pb-3 dark:border-zinc-800">
            <div className="h-8 w-44 rounded-lg bg-zinc-200 dark:bg-zinc-800" />
          </div>

          <div className="space-y-10">
            {[0, 1].map((group) => (
              <div key={group}>
                <div className="mb-4 h-4 w-28 rounded bg-zinc-200 dark:bg-zinc-800" />
                <div className="grid gap-4">
                  {[0, 1, 2].map((skill) => (
                    <div
                      key={skill}
                      className="flex items-center gap-3 rounded-2xl border border-zinc-200/60 bg-white p-3 dark:border-zinc-800/80 dark:bg-zinc-900/35"
                    >
                      <div className="h-10 w-10 shrink-0 rounded-lg bg-zinc-200 dark:bg-zinc-800" />
                      <div className="h-4 w-32 rounded bg-zinc-200 dark:bg-zinc-800" />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Penghargaan & Sertifikasi Skeleton */}
      <section className="mt-16">
        <div className="mb-8 border-b border-zinc-200 pb-3 dark:border-zinc-800">
          <div className="h-8 w-64 rounded-lg bg-zinc-200 dark:bg-zinc-800" />
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {[0, 1].map((item) => (
            <div
              key={item}
              className="flex flex-col justify-between rounded-2xl border border-zinc-200/70 bg-white p-5 dark:border-zinc-800/80 dark:bg-zinc-900/35"
            >
              <div>
                <div className="h-5 w-28 rounded-full bg-zinc-200 dark:bg-zinc-800" />
                <div className="mt-3 h-5 w-3/4 rounded-lg bg-zinc-200 dark:bg-zinc-800" />
                <div className="mt-2 h-4 w-1/2 rounded bg-zinc-200/80 dark:bg-zinc-800/80" />
                <div className="mt-4 aspect-[16/10] w-full rounded-xl bg-zinc-200 dark:bg-zinc-800" />
              </div>
              <div className="mt-4 flex gap-2 border-t border-zinc-100 pt-3 dark:border-zinc-800/70">
                <div className="h-7 w-28 rounded-lg bg-zinc-200 dark:bg-zinc-800" />
                <div className="h-7 w-32 rounded-lg bg-zinc-200 dark:bg-zinc-800" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
