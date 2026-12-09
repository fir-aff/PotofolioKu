"use client";

import Link from "next/link";
import { getProjectImageUrl } from "@/lib/api";
import type { Project } from "@/lib/types";
import { BentoCard } from "@/components/bento/MotionPrimitives";
import { useLanguage } from "@/components/LanguageProvider";
import { pickLocalized } from "@/lib/i18n";

interface ProjectDetailClientProps {
  project: Project;
}

export default function ProjectDetailClient({
  project,
}: ProjectDetailClientProps) {
  const { lang, t } = useLanguage();
  const thumbnailUrl = getProjectImageUrl(project.image_url);
  const title = pickLocalized(project.title, project.title_en, lang);
  const shortDesc = pickLocalized(
    project.short_description,
    project.short_description_en,
    lang
  );
  const content = pickLocalized(project.content, project.content_en, lang);

  return (
    <article className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 lg:px-8 sm:py-16">
      {/* Back button */}
      <div className="mb-6">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 rounded-full border border-zinc-200/80 bg-white/80 px-4 py-2 text-xs font-semibold text-zinc-700 backdrop-blur-md transition hover:border-indigo-300 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-300 dark:hover:border-indigo-500/40 dark:hover:text-indigo-400"
        >
          <span aria-hidden="true">&larr;</span>
          {t.projectDetail.backToProjects}
        </Link>
      </div>

      {/* Bento Header Card */}
      <BentoCard interactive={false} className="p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center rounded-full border border-indigo-200/80 bg-indigo-50/80 px-3 py-1 text-xs font-semibold text-indigo-700 dark:border-indigo-500/25 dark:bg-indigo-500/10 dark:text-indigo-300">
            {project.category}
          </span>
          {project.is_featured && (
            <span className="inline-flex items-center gap-1 rounded-full border border-amber-300/60 bg-amber-400/90 px-3 py-1 text-xs font-bold text-zinc-950">
              {t.projectDetail.featured}
            </span>
          )}
        </div>

        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
          {title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
          {shortDesc}
        </p>

        {/* Action Links */}
        {(project.github_url || project.live_url) && (
          <div className="mt-6 flex flex-wrap gap-3 border-t border-zinc-200/70 pt-5 dark:border-zinc-800/70">
            {project.github_url && (
              <a
                href={project.github_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-600 dark:bg-white dark:text-zinc-950 dark:hover:bg-indigo-400 dark:hover:text-white"
              >
                {t.projectDetail.githubRepo}
              </a>
            )}
            {project.live_url && (
              <a
                href={project.live_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-zinc-300/90 bg-white/80 px-5 py-2.5 text-sm font-semibold text-zinc-800 shadow-sm transition hover:border-indigo-300 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900/80 dark:text-zinc-200 dark:hover:border-indigo-500/40 dark:hover:bg-zinc-800"
              >
                {t.projectDetail.liveDemo} ↗
              </a>
            )}
          </div>
        )}
      </BentoCard>

      {/* Thumbnail Bento Card */}
      {thumbnailUrl && (
        <BentoCard interactive={false} delay={0.08} className="mt-6 p-2 sm:p-3">
          <div className="overflow-hidden rounded-2xl bg-zinc-100 dark:bg-zinc-950">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={thumbnailUrl}
              alt={title}
              className="max-h-[480px] w-full object-cover"
            />
          </div>
        </BentoCard>
      )}

      {/* Content Bento Card */}
      <BentoCard interactive={false} delay={0.14} className="mt-6 p-6 sm:p-8">
        <div
          className="prose prose-zinc max-w-none dark:prose-invert space-y-6 leading-8 text-zinc-800 dark:text-zinc-200"
          dangerouslySetInnerHTML={{ __html: content }}
        />
      </BentoCard>
    </article>
  );
}
