export default function ProjectsLoading() {
  return (
    <div
      className="mx-auto w-full max-w-5xl px-4 py-12 sm:px-6 lg:px-8 sm:py-16 animate-pulse"
      aria-busy="true"
      aria-label="Memuat daftar proyek"
    >
      {/* Header Skeleton */}
      <div className="text-center sm:text-left">
        <div className="mx-auto h-9 w-64 rounded-xl bg-zinc-200 dark:bg-zinc-800 sm:mx-0 sm:h-10" />
        <div className="mx-auto mt-3 h-5 w-96 max-w-full rounded-lg bg-zinc-200/80 dark:bg-zinc-800/80 sm:mx-0" />
      </div>

      {/* Category Tabs Skeleton */}
      <div className="mt-8 flex flex-wrap gap-2 justify-center sm:justify-start border-b border-zinc-200 pb-5 dark:border-zinc-800">
        {[0, 1, 2, 3, 4].map((tab) => (
          <div
            key={tab}
            className="h-7 w-24 rounded-full bg-zinc-200 dark:bg-zinc-800"
          />
        ))}
      </div>

      {/* Projects Grid Skeleton */}
      <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2, 3, 4, 5].map((item) => (
          <div
            key={item}
            className="flex flex-col justify-between overflow-hidden rounded-3xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900/40"
          >
            <div>
              <div className="-mx-6 -mt-6 mb-5 aspect-video bg-zinc-200 dark:bg-zinc-800" />
              <div className="h-5 w-24 rounded-full bg-zinc-200 dark:bg-zinc-800" />
              <div className="mt-4 h-6 w-3/4 rounded-lg bg-zinc-200 dark:bg-zinc-800" />
              <div className="mt-3 space-y-2">
                <div className="h-4 w-full rounded bg-zinc-200/80 dark:bg-zinc-800/80" />
                <div className="h-4 w-5/6 rounded bg-zinc-200/80 dark:bg-zinc-800/80" />
                <div className="h-4 w-2/3 rounded bg-zinc-200/80 dark:bg-zinc-800/80" />
              </div>
            </div>
            <div className="mt-6 flex items-center justify-between">
              <div className="h-4 w-24 rounded bg-zinc-200 dark:bg-zinc-800" />
              <div className="flex gap-3">
                <div className="h-4 w-12 rounded bg-zinc-200/80 dark:bg-zinc-800/80" />
                <div className="h-4 w-10 rounded bg-zinc-200/80 dark:bg-zinc-800/80" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
