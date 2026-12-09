export default function HomeLoading() {
  return (
    <div
      className="mx-auto w-full max-w-6xl px-4 pt-6 pb-16 sm:px-6 sm:pt-8 lg:px-8 animate-pulse"
      aria-busy="true"
      aria-label="Memuat portofolio"
    >
      <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-6 lg:grid-cols-12">
        {/* Intro Card Skeleton */}
        <div className="h-72 rounded-3xl border border-zinc-200/80 bg-white/80 p-8 dark:border-zinc-800/80 dark:bg-zinc-900/55 md:col-span-6 lg:col-span-8">
          <div className="h-6 w-40 rounded-full bg-zinc-200 dark:bg-zinc-800" />
          <div className="mt-5 h-9 w-4/5 rounded-2xl bg-zinc-200 dark:bg-zinc-800" />
          <div className="mt-3 h-9 w-2/3 rounded-2xl bg-zinc-200 dark:bg-zinc-800" />
          <div className="mt-6 flex gap-3">
            <div className="h-10 w-32 rounded-full bg-zinc-200 dark:bg-zinc-800" />
            <div className="h-10 w-28 rounded-full bg-zinc-200 dark:bg-zinc-800" />
          </div>
        </div>

        {/* Portrait Card Skeleton */}
        <div className="h-72 rounded-3xl border border-zinc-200/80 bg-white/80 p-6 dark:border-zinc-800/80 dark:bg-zinc-900/55 md:col-span-6 lg:col-span-4" />

        {/* Stats & Socials Card Skeleton */}
        <div className="h-48 rounded-3xl border border-zinc-200/80 bg-white/80 p-6 dark:border-zinc-800/80 dark:bg-zinc-900/55 md:col-span-6 lg:col-span-5" />

        {/* Tech Stack Card Skeleton */}
        <div className="h-48 rounded-3xl border border-zinc-200/80 bg-white/80 p-6 dark:border-zinc-800/80 dark:bg-zinc-900/55 md:col-span-6 lg:col-span-7" />

        {/* Featured Projects Card Skeleton */}
        <div className="h-72 rounded-3xl border border-zinc-200/80 bg-white/80 p-6 dark:border-zinc-800/80 dark:bg-zinc-900/55 md:col-span-6 lg:col-span-12" />

        {/* Experience & Achievements Card Skeleton */}
        <div className="h-80 rounded-3xl border border-zinc-200/80 bg-white/80 p-6 dark:border-zinc-800/80 dark:bg-zinc-900/55 md:col-span-6 lg:col-span-7" />

        {/* Quick Contact Card Skeleton */}
        <div className="h-80 rounded-3xl border border-zinc-200/80 bg-white/80 p-6 dark:border-zinc-800/80 dark:bg-zinc-900/55 md:col-span-6 lg:col-span-5" />
      </div>
    </div>
  );
}
