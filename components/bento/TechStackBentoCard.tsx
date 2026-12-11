"use client";

import Link from "next/link";
import { getStorageUrl } from "@/lib/api";
import type { Skill } from "@/lib/types";
import { BentoCard } from "@/components/bento/MotionPrimitives";
import { useLanguage } from "@/components/LanguageProvider";

interface TechStackBentoCardProps {
  skills: Skill[];
}

function SkillPill({ skill }: { skill: Skill }) {
  const fileUrl = getStorageUrl(skill.icon_file);
  const trimmedSvg = skill.icon_svg?.trim() ?? "";

  return (
    <div className="flex shrink-0 items-center gap-2.5 rounded-2xl border border-zinc-200/80 bg-zinc-50/85 px-3.5 py-2 shadow-2xs transition-colors hover:border-indigo-300/80 hover:bg-white dark:border-zinc-800/80 dark:bg-zinc-950/60 dark:hover:border-indigo-500/40 dark:hover:bg-zinc-900">
      {fileUrl ? (
        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white p-1 dark:bg-zinc-900">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={fileUrl}
            alt={skill.name}
            className="h-full w-full object-contain"
          />
        </div>
      ) : trimmedSvg && trimmedSvg.toLowerCase().includes("<svg") ? (
        <div
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white p-1 text-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 [&>svg]:h-full [&>svg]:w-full"
          dangerouslySetInnerHTML={{ __html: trimmedSvg }}
        />
      ) : (
        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-indigo-500/10 text-[10px] font-bold text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-300">
          {skill.name.slice(0, 2).toUpperCase()}
        </div>
      )}
      <div className="min-w-0">
        <p className="whitespace-nowrap text-xs font-semibold text-zinc-900 dark:text-zinc-100">
          {skill.name}
        </p>
        <p className="whitespace-nowrap text-[10px] text-zinc-500 dark:text-zinc-400">
          {skill.category}
        </p>
      </div>
    </div>
  );
}

export default function TechStackBentoCard({ skills }: TechStackBentoCardProps) {
  const { t } = useLanguage();
  const techSkills = skills.filter((skill) => skill.category !== "Soft Skill");
  const useMarquee = techSkills.length > 5;
  const midpoint = Math.ceil(techSkills.length / 2);
  const firstRow = techSkills.slice(0, midpoint);
  const secondRow = techSkills.slice(midpoint);

  return (
    <BentoCard reveal={false} className="h-full p-5 sm:p-6">
      <div className="flex h-full flex-col justify-between gap-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
              {t.home.techStackTag}
            </p>
            <h2 className="mt-1 text-lg font-bold text-zinc-900 dark:text-white">
              {t.home.techStackTitle}
            </h2>
          </div>
          <Link
            href="/about"
            className="inline-flex shrink-0 items-center gap-1 rounded-full border border-zinc-200/80 bg-zinc-50/80 px-3 py-1 text-[11px] font-semibold text-zinc-600 transition hover:border-indigo-300 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-300 dark:hover:border-indigo-500/40 dark:hover:text-indigo-400"
          >
            {techSkills.length} {t.home.skillsCountSuffix}
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>

        {techSkills.length === 0 ? (
          <div className="flex flex-1 items-center justify-center rounded-2xl border border-dashed border-zinc-200 p-6 text-center dark:border-zinc-800">
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              {t.home.noSkills}
            </p>
          </div>
        ) : useMarquee ? (
          <div className="group/marquee relative flex flex-col gap-2.5 overflow-hidden py-1 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
            <div className="flex w-max gap-2.5 animate-bento-marquee">
              {[...firstRow, ...firstRow].map((skill, idx) => (
                <SkillPill key={`r1-${skill.id}-${idx}`} skill={skill} />
              ))}
            </div>
            {secondRow.length > 0 && (
              <div className="flex w-max gap-2.5 animate-bento-marquee-reverse">
                {[...secondRow, ...secondRow].map((skill, idx) => (
                  <SkillPill key={`r2-${skill.id}-${idx}`} skill={skill} />
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="flex flex-wrap gap-2.5">
            {techSkills.map((skill) => (
              <SkillPill key={skill.id} skill={skill} />
            ))}
          </div>
        )}

        <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
          {t.home.techStackFooter}
        </p>
      </div>
    </BentoCard>
  );
}
