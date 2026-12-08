export default function HomeLoading() {
  return (
    <div
      className="mx-auto w-full max-w-6xl px-4 pt-8 pb-20 sm:px-6 lg:px-8 sm:pt-12 animate-pulse"
      aria-busy="true"
      aria-label="Memuat portofolio"
    >
      {/* Hero Bento Grid Skeleton */}
      <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-6 lg:grid-cols-12">
        <div className="h-72 rounded-3xl border border-zinc-200/80 bg-white/80 p-8 dark:border-zinc-800/80 dark:bg-zinc-900/55 md:col-span-6 lg:col-span-8">
          <div className="h-6 w-40 rounded-full bg-zinc-200 dark:bg-zinc-800" />
          <div className="mt-5 h-10 w-4/5 rounded-2xl bg-zinc-200 dark:bg-zinc-800" />
          <div className="mt-3 h-10 w-2/3 rounded-2xl bg-zinc-200 dark:bg-zinc-800" />
          <div className="mt-6 flex gap-3">
            <div className="h-11 w-36 rounded-full bg-zinc-200 dark:bg-zinc-800" />
            <div className="h-11 w-32 rounded-full bg-zinc-200 dark:bg-zinc-800" />
          </div>
        </div>
        <div className="h-72 rounded-3xl border border-zinc-200/80 bg-white/80 p-6 dark:border-zinc-800/80 dark:bg-zinc-900/55 md:col-span-3 lg:col-span-4" />
        <div className="h-44 rounded-3xl border border-zinc-200/80 bg-white/80 p-6 dark:border-zinc-800/80 dark:bg-zinc-900/55 md:col-span-3 lg:col-span-5" />
        <div className="h-44 rounded-3xl border border-zinc-200/80 bg-white/80 p-6 dark:border-zinc-800/80 dark:bg-zinc-900/55 md:col-span-6 lg:col-span-7" />
      </div>

      {/* Section Skeleton */}
      <div className="mt-20">
        <div className="h-6 w-32 rounded-full bg-zinc-200 dark:bg-zinc-800" />
        <div className="mt-3 h-9 w-64 rounded-xl bg-zinc-200 dark:bg-zinc-800" />
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="h-64 rounded-3xl border border-zinc-200/80 bg-white/80 p-5 dark:border-zinc-800/80 dark:bg-zinc-900/55"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
