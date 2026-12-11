"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  getProjectCategoriesList,
  getProjectImageUrl,
  getStorageFileUrl,
} from "@/lib/api";
import type {
  Achievement,
  Experience,
  ProfileSetting,
  Project,
  Skill,
} from "@/lib/types";
import { BentoCard } from "@/components/bento/MotionPrimitives";
import TechStackBentoCard from "@/components/bento/TechStackBentoCard";
import QuickContactCard from "@/components/bento/QuickContactCard";
import { useLanguage } from "@/components/LanguageProvider";
import { formatLocalizedDate, pickLocalized } from "@/lib/i18n";

interface FullBentoHomeProps {
  profile: ProfileSetting | null;
  skills: Skill[];
  projects: Project[];
  experiences: Experience[];
  achievements: Achievement[];
  fallbackCvUrl: string;
}

const DEFAULT_SPECIALIZATIONS = [
  "Web Development",
  "Cybersecurity",
  "UI/UX Design",
  "Networking",
];

const BADGE_COLOR_CLASSES: Record<string, string> = {
  emerald:
    "border-emerald-200/80 bg-emerald-50/90 text-emerald-700 dark:border-emerald-500/25 dark:bg-emerald-500/10 dark:text-emerald-300",
  purple:
    "border-purple-200/80 bg-purple-50/90 text-purple-700 dark:border-purple-500/25 dark:bg-purple-500/10 dark:text-purple-300",
  blue:
    "border-blue-200/80 bg-blue-50/90 text-blue-700 dark:border-blue-500/25 dark:bg-blue-500/10 dark:text-blue-300",
  amber:
    "border-amber-200/80 bg-amber-50/90 text-amber-700 dark:border-amber-500/25 dark:bg-amber-500/10 dark:text-amber-300",
  rose:
    "border-rose-200/80 bg-rose-50/90 text-rose-700 dark:border-rose-500/25 dark:bg-rose-500/10 dark:text-rose-300",
  indigo:
    "border-indigo-200/80 bg-indigo-50/90 text-indigo-700 dark:border-indigo-500/25 dark:bg-indigo-500/10 dark:text-indigo-300",
  zinc:
    "border-zinc-200/80 bg-zinc-100/90 text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300",
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.04,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 16, scale: 0.985 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.42,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "P";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export default function FullBentoHome({
  profile,
  skills,
  projects,
  experiences,
  achievements,
  fallbackCvUrl,
}: FullBentoHomeProps) {
  const { lang, t } = useLanguage();

  const fullName = profile?.full_name || "Senior Developer";
  const roleTitle =
    pickLocalized(profile?.role_title, profile?.role_title_en, lang) ||
    t.home.defaultRole;
  const heroHeadline =
    pickLocalized(profile?.hero_headline, profile?.hero_headline_en, lang) ||
    t.home.defaultHeadline;
  const heroDescription =
    pickLocalized(
      profile?.hero_description,
      profile?.hero_description_en,
      lang
    ) || t.home.defaultDescription;
  const isOpenToWork = profile?.is_open_to_work ?? true;
  const openToWorkText =
    pickLocalized(
      profile?.open_to_work_text,
      profile?.open_to_work_text_en,
      lang
    ) || t.home.defaultOpenToWork;
  const specializations =
    profile?.specializations && profile.specializations.length > 0
      ? profile.specializations
      : DEFAULT_SPECIALIZATIONS;

  const avatarUrl = getStorageFileUrl(profile?.avatar_url);
  const cvUrl =
    getStorageFileUrl(profile?.cv_url, fallbackCvUrl) ?? fallbackCvUrl;
  const githubUrl = profile?.github_url || "https://github.com";
  const linkedinUrl = profile?.linkedin_url || "https://linkedin.com";
  const emailHref = profile?.email ? `mailto:${profile.email}` : "/contact";

  const stats = [
    {
      label: t.home.statsProjects,
      value: projects.length,
      accent: "text-indigo-600 dark:text-indigo-400",
    },
    {
      label: t.home.statsSkills,
      value: skills.length,
      accent: "text-purple-600 dark:text-purple-400",
    },
    {
      label: t.home.statsExperiences,
      value: experiences.length,
      accent: "text-emerald-600 dark:text-emerald-400",
    },
    {
      label: t.home.statsCertifications,
      value: achievements.length,
      accent: "text-amber-600 dark:text-amber-400",
    },
  ];

  const featuredOnly = projects.filter((p) => p.is_featured);
  const featuredProjects = (
    featuredOnly.length > 0 ? featuredOnly : projects
  ).slice(0, 4);

  const featuredGridClass =
    featuredProjects.length >= 4
      ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
      : featuredProjects.length === 3
      ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
      : featuredProjects.length === 2
      ? "grid-cols-1 sm:grid-cols-2"
      : "grid-cols-1";

  const recentExperiences = experiences.slice(0, 3);
  const recentAchievements = achievements.slice(0, 3);

  return (
    <section className="mx-auto w-full max-w-6xl px-4 pt-6 pb-16 sm:px-6 sm:pt-8 lg:px-8">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-6 lg:grid-cols-12"
      >
        {/* 1. Kartu Intro Utama */}
        <motion.div
          variants={cardVariants}
          className="md:col-span-6 lg:col-span-8"
        >
          <BentoCard reveal={false} className="h-full p-6 sm:p-8">
            <div className="flex h-full flex-col justify-between gap-6">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200/80 bg-zinc-100/80 px-3 py-1 text-xs font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-800/80 dark:text-zinc-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
                    {roleTitle}
                  </div>
                  <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    {t.home.greeting}{" "}
                    <strong className="font-semibold text-zinc-800 dark:text-zinc-200">
                      {fullName}
                    </strong>
                  </span>
                </div>

                <h1 className="mt-4 bg-gradient-to-br from-zinc-900 via-zinc-800 to-indigo-600 bg-clip-text text-3xl font-extrabold tracking-tight text-transparent dark:from-white dark:via-zinc-100 dark:to-indigo-400 sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
                  {heroHeadline}
                </h1>

                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-[15px]">
                  {heroDescription}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-600 dark:bg-white dark:text-zinc-950 dark:hover:bg-indigo-400 dark:hover:text-white"
                >
                  {t.home.viewProjects}
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="2"
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                    />
                  </svg>
                </Link>

                <a
                  href={cvUrl}
                  download
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-zinc-300/90 bg-white/80 px-5 py-2.5 text-sm font-semibold text-zinc-900 shadow-sm transition hover:border-zinc-400 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900/80 dark:text-white dark:hover:border-zinc-600 dark:hover:bg-zinc-800"
                >
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="2"
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3"
                    />
                  </svg>
                  {t.home.downloadCv}
                </a>
              </div>
            </div>
          </BentoCard>
        </motion.div>

        {/* 2. Kartu Foto Profil Khusus */}
        <motion.div
          variants={cardVariants}
          className="md:col-span-6 lg:col-span-4"
        >
          <BentoCard
            reveal={false}
            className="h-full min-h-[290px] sm:min-h-[320px]"
          >
            <div className="relative flex h-full w-full flex-col justify-end overflow-hidden pt-10">
              {/* Subtle Radial Gradient Glow Behind Portrait */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_68%,rgba(99,102,241,0.24),rgba(168,85,247,0.12)_48%,transparent_75%)] dark:bg-[radial-gradient(circle_at_50%_68%,rgba(99,102,241,0.34),rgba(168,85,247,0.16)_48%,transparent_75%)]"
              />

              {/* Floating Open to Work Badge */}
              <div className="absolute top-4 left-4 z-20">
                {isOpenToWork ? (
                  <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200/90 bg-white/90 px-3 py-1.5 text-xs font-semibold text-emerald-700 shadow-sm backdrop-blur-md dark:border-emerald-500/30 dark:bg-zinc-950/80 dark:text-emerald-300">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                    </span>
                    {openToWorkText}
                  </div>
                ) : (
                  <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200/90 bg-white/90 px-3 py-1.5 text-xs font-semibold text-zinc-600 shadow-sm backdrop-blur-md dark:border-zinc-700 dark:bg-zinc-950/80 dark:text-zinc-300">
                    <span className="h-2 w-2 rounded-full bg-zinc-400" />
                    {openToWorkText}
                  </div>
                )}
              </div>

              {avatarUrl ? (
                <div className="relative z-10 flex w-full flex-1 items-end justify-center px-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={avatarUrl}
                    alt={fullName}
                    className="h-full max-h-[300px] lg:max-h-[320px] w-full origin-bottom scale-[1.06] object-contain object-bottom drop-shadow-[0_12px_28px_rgba(79,70,229,0.22)] transition-transform duration-500 ease-out group-hover/bento:scale-[1.1]"
                  />
                </div>
              ) : (
                <div className="relative z-10 flex h-full w-full flex-col items-center justify-center px-6 pb-8 text-center">
                  <div className="flex h-24 w-24 items-center justify-center rounded-full border border-indigo-300/60 bg-gradient-to-br from-indigo-500/20 via-purple-500/20 to-pink-500/20 text-2xl font-extrabold tracking-tight text-indigo-700 shadow-inner dark:border-indigo-400/30 dark:text-indigo-200">
                    {getInitials(fullName)}
                  </div>
                  <p className="mt-3 text-sm font-bold text-zinc-900 dark:text-white">
                    {fullName}
                  </p>
                  <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                    {roleTitle}
                  </p>
                </div>
              )}
            </div>
          </BentoCard>
        </motion.div>

        {/* 3. Kartu Jejaring, Spesialisasi & Statistik */}
        <motion.div
          variants={cardVariants}
          className="md:col-span-6 lg:col-span-5"
        >
          <BentoCard reveal={false} className="h-full p-5 sm:p-6">
            <div className="flex h-full flex-col justify-between gap-4">
              {/* Top: Social Links */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                    {t.home.profileSummaryTag}
                  </p>
                  <h2 className="mt-0.5 text-base font-bold text-zinc-900 dark:text-white">
                    {t.home.profileSummaryTitle}
                  </h2>
                </div>

                <div className="flex items-center gap-1.5">
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="GitHub"
                    aria-label="GitHub"
                    className="flex h-8 w-8 items-center justify-center rounded-xl border border-zinc-200/80 bg-zinc-50/80 text-zinc-700 transition hover:border-indigo-300 hover:bg-white hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-300 dark:hover:border-indigo-500/40 dark:hover:text-white"
                  >
                    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        fillRule="evenodd"
                        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </a>
                  <a
                    href={linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="LinkedIn"
                    aria-label="LinkedIn"
                    className="flex h-8 w-8 items-center justify-center rounded-xl border border-zinc-200/80 bg-zinc-50/80 text-zinc-700 transition hover:border-indigo-300 hover:bg-white hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-300 dark:hover:border-indigo-500/40 dark:hover:text-white"
                  >
                    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        fillRule="evenodd"
                        d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </a>
                  <a
                    href={emailHref}
                    title={profile?.email || "Email"}
                    aria-label="Email"
                    className="flex h-8 w-8 items-center justify-center rounded-xl border border-zinc-200/80 bg-zinc-50/80 text-zinc-700 transition hover:border-indigo-300 hover:bg-white hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-300 dark:hover:border-indigo-500/40 dark:hover:text-white"
                  >
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="1.8"
                      stroke="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                      />
                    </svg>
                  </a>
                </div>
              </div>

              {/* Middle: Specializations */}
              <div className="flex flex-wrap gap-1.5">
                {specializations.map((spec) => (
                  <span
                    key={spec}
                    className="rounded-xl border border-zinc-200/80 bg-zinc-100/75 px-2.5 py-1 text-[11px] font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-800/75 dark:text-zinc-300"
                  >
                    {spec}
                  </span>
                ))}
              </div>

              {/* Bottom: 4 Stats */}
              <div className="grid grid-cols-4 gap-2">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-zinc-200/70 bg-zinc-50/80 px-2.5 py-2.5 text-center dark:border-zinc-800/80 dark:bg-zinc-950/50"
                  >
                    <p
                      className={`text-lg font-extrabold tracking-tight ${stat.accent}`}
                    >
                      {stat.value}
                    </p>
                    <p className="mt-0.5 truncate text-[10px] font-medium text-zinc-500 dark:text-zinc-400">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </BentoCard>
        </motion.div>

        {/* 4. Kartu Tech Stack / Skills */}
        <motion.div
          variants={cardVariants}
          className="md:col-span-6 lg:col-span-7"
        >
          <TechStackBentoCard skills={skills} />
        </motion.div>

        {/* 5. Kartu Proyek Unggulan (Featured Projects) */}
        <motion.div
          variants={cardVariants}
          className="md:col-span-6 lg:col-span-12"
        >
          <BentoCard reveal={false} interactive={false} className="p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                  {t.home.featuredTag}
                </p>
                <h2 className="mt-0.5 text-lg font-bold text-zinc-900 dark:text-white">
                  {t.home.featuredTitle}
                </h2>
              </div>

              <Link
                href="/projects"
                className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200/80 bg-zinc-50/80 px-3.5 py-1.5 text-xs font-semibold text-zinc-700 transition hover:border-indigo-300 hover:bg-white hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-300 dark:hover:border-indigo-500/40 dark:hover:text-indigo-400"
              >
                {t.home.viewAllProjects}
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>

            {featuredProjects.length === 0 ? (
              <div className="mt-4 rounded-2xl border border-dashed border-zinc-200 p-8 text-center dark:border-zinc-800">
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  {t.home.noProjects}
                </p>
              </div>
            ) : (
              <div className={`mt-4 grid gap-4 ${featuredGridClass}`}>
                {featuredProjects.map((project) => {
                  const thumbnailUrl = getProjectImageUrl(project.image_url);
                  const projectTitle = pickLocalized(
                    project.title,
                    project.title_en,
                    lang
                  );
                  const projectShortDesc = pickLocalized(
                    project.short_description,
                    project.short_description_en,
                    lang
                  );
                  const projectCategories = getProjectCategoriesList(project);
                  return (
                    <div
                      key={project.id}
                      className="group/proj flex flex-col justify-between rounded-2xl border border-zinc-200/75 bg-zinc-50/70 p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-300/80 hover:bg-white hover:shadow-md dark:border-zinc-800/80 dark:bg-zinc-950/50 dark:hover:border-indigo-500/40 dark:hover:bg-zinc-900/70"
                    >
                      <div>
                        <Link
                          href={`/projects/${project.slug}`}
                          className="relative mb-3 block aspect-video overflow-hidden rounded-xl border border-zinc-200/70 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-800/70"
                        >
                          {thumbnailUrl ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={thumbnailUrl}
                              alt={projectTitle}
                              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover/proj:scale-105"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-indigo-500/10 via-purple-500/10 to-pink-500/10 text-[11px] font-semibold text-zinc-400">
                              {t.home.noPreview}
                            </div>
                          )}

                          {projectCategories.length > 0 && (
                            <div className="absolute top-2 left-2 right-2 flex flex-wrap gap-1.5">
                              {projectCategories.map((cat) => (
                                <span
                                  key={cat}
                                  className="rounded-full border border-white/40 bg-zinc-950/70 px-2 py-0.5 text-[10px] font-semibold text-white backdrop-blur-md"
                                >
                                  {cat}
                                </span>
                              ))}
                            </div>
                          )}
                        </Link>

                        <h3 className="line-clamp-1 text-sm font-bold text-zinc-900 transition-colors group-hover/proj:text-indigo-600 dark:text-white dark:group-hover/proj:text-indigo-400">
                          <Link href={`/projects/${project.slug}`}>
                            {projectTitle}
                          </Link>
                        </h3>

                        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                          {projectShortDesc}
                        </p>
                      </div>

                      <div className="mt-3 flex items-center justify-between border-t border-zinc-200/70 pt-2.5 dark:border-zinc-800/70">
                        <Link
                          href={`/projects/${project.slug}`}
                          className="text-[11px] font-semibold text-indigo-600 transition hover:underline dark:text-indigo-400"
                        >
                          {t.home.detailLink} &rarr;
                        </Link>

                        <div className="flex items-center gap-1.5">
                          {project.github_url && (
                            <a
                              href={project.github_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="rounded-full border border-zinc-200/80 bg-white px-2.5 py-0.5 text-[10px] font-medium text-zinc-700 transition hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                            >
                              GitHub
                            </a>
                          )}
                          {project.live_url && (
                            <a
                              href={project.live_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="rounded-full border border-indigo-200/80 bg-indigo-50/80 px-2.5 py-0.5 text-[10px] font-medium text-indigo-700 transition hover:bg-indigo-100 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-300"
                            >
                              Live ↗
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </BentoCard>
        </motion.div>

        {/* 6. Kartu Experience & Achievements Ringkas */}
        <motion.div
          variants={cardVariants}
          className="md:col-span-6 lg:col-span-7"
        >
          <BentoCard reveal={false} interactive={false} className="h-full p-5 sm:p-6">
            <div className="flex h-full flex-col justify-between gap-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                    {t.home.trackRecordTag}
                  </p>
                  <h2 className="mt-0.5 text-lg font-bold text-zinc-900 dark:text-white">
                    {t.home.expAndCertTitle}
                  </h2>
                </div>

                <Link
                  href="/about"
                  className="inline-flex items-center gap-1 rounded-full border border-zinc-200/80 bg-zinc-50/80 px-3 py-1 text-xs font-semibold text-zinc-700 transition hover:border-indigo-300 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-300 dark:hover:border-indigo-500/40 dark:hover:text-indigo-400"
                >
                  {t.home.moreLink}
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                {/* Mini-Timeline Experiences */}
                <div>
                  <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    {t.home.recentExperiences}
                  </h3>

                  {recentExperiences.length === 0 ? (
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      {t.home.noExperiences}
                    </p>
                  ) : (
                    <div className="relative space-y-3 border-l border-zinc-200/90 pl-4 dark:border-zinc-800">
                      {recentExperiences.map((exp) => {
                        const fallbackColor =
                          exp.type === "Pekerjaan"
                            ? "emerald"
                            : exp.type === "Asisten Lab"
                            ? "purple"
                            : "blue";
                        const badgeColor =
                          BADGE_COLOR_CLASSES[exp.type_color ?? fallbackColor] ??
                          BADGE_COLOR_CLASSES.blue;
                        const expRole = pickLocalized(
                          exp.title_role,
                          exp.title_role_en,
                          lang
                        );

                        return (
                          <div
                            key={exp.id}
                            className="relative rounded-xl border border-zinc-200/60 bg-zinc-50/75 p-3 dark:border-zinc-800/70 dark:bg-zinc-950/40"
                          >
                            <span className="absolute -left-[21px] top-3.5 flex h-2.5 w-2.5 items-center justify-center rounded-full border border-zinc-300 bg-white dark:border-zinc-700 dark:bg-zinc-950">
                              <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
                            </span>

                            <div className="flex flex-wrap items-center justify-between gap-1.5">
                              <span
                                className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${badgeColor}`}
                              >
                                {exp.type}
                              </span>
                              <span className="text-[10px] text-zinc-500 dark:text-zinc-400">
                                {formatLocalizedDate(exp.start_date, lang, "short")}{" "}
                                &ndash;{" "}
                                {exp.end_date
                                  ? formatLocalizedDate(exp.end_date, lang, "short")
                                  : t.home.present}
                              </span>
                            </div>

                            <p className="mt-1.5 line-clamp-1 text-xs font-bold text-zinc-900 dark:text-white">
                              {expRole}
                            </p>
                            <p className="line-clamp-1 text-[11px] font-medium text-indigo-600 dark:text-indigo-400">
                              {exp.company_organization}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Recent Achievements */}
                <div>
                  <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    {t.home.certAndAwards}
                  </h3>

                  {recentAchievements.length === 0 ? (
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      {t.home.noAchievements}
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {recentAchievements.map((ach) => {
                        const achTitle = pickLocalized(
                          ach.title,
                          ach.title_en,
                          lang
                        );
                        const achIssuer = pickLocalized(
                          ach.issuer,
                          ach.issuer_en,
                          lang
                        );
                        return (
                          <div
                            key={ach.id}
                            className="rounded-xl border border-zinc-200/60 bg-zinc-50/75 p-3 dark:border-zinc-800/70 dark:bg-zinc-950/40"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="inline-flex items-center rounded-full border border-amber-200/80 bg-amber-50/90 px-2 py-0.5 text-[10px] font-semibold text-amber-700 dark:border-amber-500/25 dark:bg-amber-500/10 dark:text-amber-300">
                                {formatLocalizedDate(ach.date_received, lang, "short")}
                              </span>
                              {ach.credential_url && (
                                <a
                                  href={ach.credential_url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-[10px] font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
                                >
                                  {t.home.credentialLink} ↗
                                </a>
                              )}
                            </div>
                            <p className="mt-1.5 line-clamp-1 text-xs font-bold text-zinc-900 dark:text-white">
                              {achTitle}
                            </p>
                            <p className="line-clamp-1 text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                              {achIssuer}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </BentoCard>
        </motion.div>

        {/* 7. Kartu Quick Contact Form */}
        <motion.div
          variants={cardVariants}
          className="md:col-span-6 lg:col-span-5"
        >
          <QuickContactCard />
        </motion.div>
      </motion.div>
    </section>
  );
}
