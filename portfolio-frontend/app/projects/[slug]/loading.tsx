export default function ProjectDetailLoading() {
  return (
    <article
      className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 lg:px-8 sm:py-16 animate-pulse"
      aria-busy="true"
      aria-label="Memuat detail proyek"
    >
      <div className="mb-6">
        <div className="h-9 w-36 rounded-full bg-zinc-200 dark:bg-zinc-800" />
      </div>

      <div className="rounded-3xl border border-zinc-200/80 bg-white/80 p-6 sm:p-8 dark:border-zinc-800/80 dark:bg-zinc-900/55">
        <div className="h-6 w-28 rounded-full bg-zinc-200 dark:bg-zinc-800" />
        <div className="mt-4 h-9 w-3/4 rounded-xl bg-zinc-200 dark:bg-zinc-800 sm:h-10" />
        <div className="mt-4 space-y-2">
          <div className="h-4 w-full rounded bg-zinc-200/80 dark:bg-zinc-800/80" />
          <div className="h-4 w-5/6 rounded bg-zinc-200/80 dark:bg-zinc-800/80" />
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <div className="h-10 w-40 rounded-full bg-zinc-200 dark:bg-zinc-800" />
          <div className="h-10 w-36 rounded-full bg-zinc-200 dark:bg-zinc-800" />
        </div>
      </div>

      <div className="mt-6 aspect-video w-full rounded-3xl border border-zinc-200/80 bg-zinc-200/80 dark:border-zinc-800/80 dark:bg-zinc-800/80" />

      <div className="mt-6 rounded-3xl border border-zinc-200/80 bg-white/80 p-6 sm:p-8 dark:border-zinc-800/80 dark:bg-zinc-900/55 space-y-4">
        <div className="h-4 w-full rounded bg-zinc-200/80 dark:bg-zinc-800/80" />
        <div className="h-4 w-11/12 rounded bg-zinc-200/80 dark:bg-zinc-800/80" />
        <div className="h-4 w-full rounded bg-zinc-200/80 dark:bg-zinc-800/80" />
        <div className="h-4 w-4/5 rounded bg-zinc-200/80 dark:bg-zinc-800/80" />
      </div>
    </article>
  );
}
