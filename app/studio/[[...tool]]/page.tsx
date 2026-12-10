import Link from "next/link";
import StudioClient from "@/components/StudioClient";
import { isSanityConfigured } from "@/sanity/env";

export { metadata, viewport } from "next-sanity/studio";

export const dynamic = "force-static";

export default function StudioPage() {
  if (!isSanityConfigured) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-950 p-6 text-zinc-100">
        <div className="max-w-lg rounded-3xl border border-zinc-800 bg-zinc-900/80 p-8 shadow-2xl">
          <span className="inline-flex items-center rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-300">
            Sanity Studio Setup Required
          </span>
          <h1 className="mt-4 text-2xl font-bold text-white">
            Project ID Sanity Belum Diisi
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            Tambahkan{" "}
            <code className="rounded bg-zinc-800 px-1.5 py-0.5 text-indigo-300">
              NEXT_PUBLIC_SANITY_PROJECT_ID
            </code>{" "}
            pada file{" "}
            <code className="rounded bg-zinc-800 px-1.5 py-0.5 text-indigo-300">
              .env.local
            </code>{" "}
            (atau Environment Variables di Vercel), lalu restart dev server untuk
            mengakses Sanity Studio.
          </p>
          <div className="mt-6">
            <Link
              href="/"
              className="inline-flex items-center rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-200"
            >
              &larr; Kembali ke Portofolio
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return <StudioClient />;
}
