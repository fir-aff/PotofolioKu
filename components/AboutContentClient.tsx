"use client";

import { getStorageUrl } from "@/lib/api";
import type { Achievement, Experience, Skill } from "@/lib/types";
import { useLanguage } from "@/components/LanguageProvider";
import { formatLocalizedDate, pickLocalized } from "@/lib/i18n";

const BADGE_COLOR_CLASSES: Record<string, string> = {
  emerald:
    "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400",
  purple:
    "bg-purple-50 text-purple-700 dark:bg-purple-950/30 dark:text-purple-400",
  blue: "bg-blue-50 text-blue-700 dark:bg-blue-950/30 dark:text-blue-400",
  amber:
    "bg-amber-50 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400",
  rose: "bg-rose-50 text-rose-700 dark:bg-rose-950/30 dark:text-rose-400",
  indigo:
    "bg-indigo-50 text-indigo-700 dark:bg-indigo-950/30 dark:text-indigo-400",
  zinc: "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300",
};

interface AboutContentClientProps {
  experiences: Experience[];
  skills: Skill[];
  achievements: Achievement[];
}

export default function AboutContentClient({
  experiences,
  skills,
  achievements,
}: AboutContentClientProps) {
  const { lang, t } = useLanguage();

  const skillsByCategory = skills.reduce(
    (acc, skill) => {
      acc[skill.category] = acc[skill.category] || [];
      acc[skill.category].push(skill);
      return acc;
    },
    {} as Record<string, Skill[]>
  );

  const skillCategories: Array<"Hard Skill" | "Soft Skill" | "Tools"> = [
    "Hard Skill",
    "Soft Skill",
    "Tools",
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 sm:py-16">
      <div className="text-center sm:text-left">
        <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
          {t.aboutPage.title}
        </h1>
        <p className="mt-4 text-base leading-8 text-zinc-600 dark:text-zinc-400 max-w-3xl">
          {t.aboutPage.subtitle}
        </p>
      </div>

      <div className="mt-16 grid gap-16 lg:grid-cols-3">
        {/* Timeline Pengalaman */}
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white mb-8 border-b border-zinc-200 pb-3 dark:border-zinc-800">
            {t.aboutPage.experiencesTitle}
          </h2>

          {experiences.length === 0 ? (
            <p className="text-zinc-500 dark:text-zinc-400">
              {t.aboutPage.noExperiences}
            </p>
          ) : (
            <div className="relative border-l border-zinc-200 pl-6 dark:border-zinc-800 space-y-12">
              {experiences.map((exp) => {
                const fallbackColor =
                  exp.type === "Pekerjaan"
                    ? "emerald"
                    : exp.type === "Asisten Lab"
                    ? "purple"
                    : "blue";
                const badgeColor =
                  BADGE_COLOR_CLASSES[exp.type_color ?? fallbackColor] ??
                  BADGE_COLOR_CLASSES.blue;
                const role = pickLocalized(
                  exp.title_role,
                  exp.title_role_en,
                  lang
                );
                const description = pickLocalized(
                  exp.description,
                  exp.description_en,
                  lang
                );

                return (
                  <div key={exp.id} className="relative">
                    {/* Circle marker */}
                    <span className="absolute -left-[31px] top-1 flex h-4 w-4 items-center justify-center rounded-full bg-white dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-700">
                      <span className="h-2 w-2 rounded-full bg-indigo-500" />
                    </span>

                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${badgeColor}`}
                      >
                        {exp.type}
                      </span>
                      <span className="text-xs text-zinc-400">
                        {formatLocalizedDate(exp.start_date, lang, "long")} -{" "}
                        {exp.end_date
                          ? formatLocalizedDate(exp.end_date, lang, "long")
                          : t.aboutPage.present}
                      </span>
                    </div>

                    <h3 className="mt-2 text-lg font-bold text-zinc-900 dark:text-white">
                      {role}
                    </h3>
                    <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                      {exp.company_organization}
                    </p>

                    <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400 whitespace-pre-line leading-6">
                      {description}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Keahlian / Skills */}
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white mb-8 border-b border-zinc-200 pb-3 dark:border-zinc-800">
            {t.aboutPage.skillsTitle}
          </h2>

          <div className="space-y-10">
            {skillCategories.map((category) => {
              const categorySkills = skillsByCategory[category] || [];
              if (categorySkills.length === 0) return null;

              return (
                <div key={category}>
                  <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-4">
                    {category}s
                  </h3>
                  <div className="grid gap-4">
                    {categorySkills.map((skill) => (
                      <div
                        key={skill.id}
                        className="flex items-center gap-3 rounded-3xl border border-zinc-200/80 bg-white/80 p-3 shadow-sm backdrop-blur-xl dark:border-zinc-800/80 dark:bg-zinc-900/55"
                      >
                        {skill.icon_file ? (
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-zinc-50 dark:bg-zinc-800/50 p-2">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={getStorageUrl(skill.icon_file) ?? ""}
                              alt={skill.name}
                              className="h-full w-full object-contain"
                            />
                          </div>
                        ) : skill.icon_svg ? (
                          <div
                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-zinc-50 dark:bg-zinc-800/50 p-2"
                            dangerouslySetInnerHTML={{ __html: skill.icon_svg }}
                          />
                        ) : (
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-zinc-100 text-zinc-400 font-bold text-xs dark:bg-zinc-800">
                            {skill.name.substring(0, 2).toUpperCase()}
                          </div>
                        )}
                        <span className="text-sm font-medium text-zinc-900 dark:text-white">
                          {skill.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Penghargaan & Sertifikasi */}
      <section className="mt-16">
        <h2 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white mb-8 border-b border-zinc-200 pb-3 dark:border-zinc-800">
          {t.aboutPage.achievementsTitle}
        </h2>

        {achievements.length === 0 ? (
          <p className="text-zinc-500 dark:text-zinc-400">
            {t.aboutPage.noAchievements}
          </p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2">
            {achievements.map((achievement) => {
              const fileUrl = getStorageUrl(achievement.certificate_file);
              const isPdf = Boolean(
                achievement.certificate_file?.toLowerCase().endsWith(".pdf")
              );
              const title = pickLocalized(
                achievement.title,
                achievement.title_en,
                lang
              );
              const issuer = pickLocalized(
                achievement.issuer,
                achievement.issuer_en,
                lang
              );

              return (
                <div
                  key={achievement.id}
                  className="flex flex-col justify-between rounded-3xl border border-zinc-200/80 bg-white/80 p-5 shadow-sm backdrop-blur-xl dark:border-zinc-800/80 dark:bg-zinc-900/55"
                >
                  <div>
                    <span className="inline-flex items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-700 dark:bg-amber-950/30 dark:text-amber-400">
                      {formatLocalizedDate(achievement.date_received, lang, "long")}
                    </span>
                    <h3 className="mt-3 text-base font-bold text-zinc-900 dark:text-white">
                      {title}
                    </h3>
                    <p className="mt-1.5 text-sm font-medium text-indigo-600 dark:text-indigo-400">
                      {issuer}
                    </p>

                    {fileUrl && !isPdf && (
                      <a
                        href={fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group mt-4 block overflow-hidden rounded-xl border border-zinc-200/70 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950/40"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={fileUrl}
                          alt={`${t.aboutPage.certificateAltPrefix} ${title}`}
                          className="aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                      </a>
                    )}
                  </div>

                  {(fileUrl || achievement.credential_url) && (
                    <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-zinc-100 pt-3 dark:border-zinc-800/70">
                      {fileUrl && (
                        <a
                          href={fileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-100 px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700"
                        >
                          {isPdf
                            ? t.aboutPage.viewCertificatePdf
                            : t.aboutPage.viewCertificate}
                        </a>
                      )}
                      {achievement.credential_url && (
                        <a
                          href={achievement.credential_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg bg-indigo-50 px-3 py-1.5 text-xs font-medium text-indigo-700 transition-colors hover:bg-indigo-100 dark:bg-indigo-950/40 dark:text-indigo-300 dark:hover:bg-indigo-900/50"
                        >
                          {t.aboutPage.viewCredential} ↗
                        </a>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
