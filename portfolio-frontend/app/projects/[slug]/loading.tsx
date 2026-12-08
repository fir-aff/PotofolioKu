export default function ProjectDetailLoading() {
  return (
    <article
      className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6 lg:px-8 sm:py-16 animate-pulse"
      aria-busy="true"
      aria-label="Memuat detail proyek"
    >
      {/* Back button Skeleton */}
      <div className="mb-8">
        <div className="h-5 w-36 rounded-lg bg-zinc-200 dark:bg-zinc-800" />
      </div>

      {/* Header Skeleton */}
      <header className="border-b border-zinc-200 pb-8 dark:border-zinc-800">
        <div className="h-6 w-28 rounded-full bg-zinc-200 dark:bg-zinc-800" />
        <div className="mt-4 h-9 w-3/4 rounded-xl bg-zinc-200 dark:bg-zinc-800 sm:h-10" />
        <div className="mt-4 space-y-2">
          <div className="h-4 w-full rounded bg-zinc-200/80 dark:bg-zinc-800/80" />
          <div className="h-4 w-5/6 rounded bg-zinc-200/80 dark:bg-zinc-800/80" />
        </div>

        {/* Action Links Skeleton */}
        <div className="mt-6 flex flex-wrap gap-4">
          <div className="h-10 w-40 rounded-full bg-zinc-200 dark:bg-zinc-800" />
          <div className="h-10 w-36 rounded-full bg-zinc-200 dark:bg-zinc-800" />
        </div>
      </header>

      {/* Thumbnail Skeleton */}
      <div className="mt-8 aspect-video w-full rounded-3xl bg-zinc-200 dark:bg-zinc-800" />

      {/* Content Skeleton */}
      <div className="mt-8 space-y-4">
        <div className="h-4 w-full rounded bg-zinc-200/80 dark:bg-zinc-800/80" />
        <div className="h-4 w-11/12 rounded bg-zinc-200/80 dark:bg-zinc-800/80" />
        <div className="h-4 w-full rounded bg-zinc-200/80 dark:bg-zinc-800/80" />
        <div className="h-4 w-4/5 rounded bg-zinc-200/80 dark:bg-zinc-800/80" />
        <div className="pt-2 h-4 w-full rounded bg-zinc-200/80 dark:bg-zinc-800/80" />
        <div className="h-4 w-3/4 rounded bg-zinc-200/80 dark:bg-zinc-800/80" />
      </div>
    </article>
  );
}
