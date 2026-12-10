"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { getStorageFileUrl } from "@/lib/api";
import type { ProfileSetting } from "@/lib/types";
import { BentoCard } from "@/components/bento/MotionPrimitives";

interface HeroBentoSectionProps {
  profile: ProfileSetting | null;
  fallbackCvUrl: string;
  projectCount: number;
  skillCount: number;
  experienceCount: number;
  achievementCount: number;
}

const DEFAULT_SPECIALIZATIONS = [
  "Web Development",
  "Cybersecurity",
  "UI/UX Design",
  "Networking",
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.48,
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

export default function HeroBentoSection({
  profile,
  fallbackCvUrl,
  projectCount,
  skillCount,
  experienceCount,
  achievementCount,
}: HeroBentoSectionProps) {
  const fullName = profile?.full_name || "Senior Developer";
  const roleTitle = profile?.role_title || "Senior Fullstack Developer";
  const heroHeadline =
    profile?.hero_headline || "Merancang Produk Digital Cepat, Aman & Modern";
  const heroDescription =
    profile?.hero_description ||
    "Membangun aplikasi web performa tinggi yang skalabel, aman, dan indah secara visual dengan arsitektur modern Headless CMS, API yang terstruktur, serta pengalaman antarmuka yang responsif.";
  const isOpenToWork = profile?.is_open_to_work ?? true;
  const openToWorkText = profile?.open_to_work_text || "Open to Work";
  const specializations =
    profile?.specializations && profile.specializations.length > 0
      ? profile.specializations
      : DEFAULT_SPECIALIZATIONS;

  const avatarUrl = getStorageFileUrl(profile?.avatar_url);
  const cvUrl = getStorageFileUrl(profile?.cv_url, fallbackCvUrl) ?? fallbackCvUrl;
  const githubUrl = profile?.github_url || "https://github.com";
  const linkedinUrl = profile?.linkedin_url || "https://linkedin.com";
  const emailHref = profile?.email ? `mailto:${profile.email}` : "/#contact";

  const stats = [
    { label: "Proyek", value: projectCount, accent: "text-indigo-600 dark:text-indigo-400" },
    { label: "Keahlian", value: skillCount, accent: "text-purple-600 dark:text-purple-400" },
    { label: "Pengalaman", value: experienceCount, accent: "text-emerald-600 dark:text-emerald-400" },
    { label: "Sertifikasi", value: achievementCount, accent: "text-amber-600 dark:text-amber-400" },
  ];

  return (
    <section
      id="home"
      className="mx-auto w-full max-w-6xl px-4 pt-8 pb-12 sm:px-6 lg:px-8 sm:pt-12 sm:pb-16"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-6 lg:grid-cols-12"
      >
        {/* Row 1 Left: Main Profile / Intro Bento Card */}
        <motion.div variants={cardVariants} className="md:col-span-6 lg:col-span-8">
          <BentoCard reveal={false} className="h-full p-6 sm:p-8 lg:p-10">
            <div className="flex h-full flex-col justify-between gap-8">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200/80 bg-zinc-100/80 px-3 py-1 text-xs font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-800/80 dark:text-zinc-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
                    {roleTitle}
                  </div>
                  <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    Halo, saya{" "}
                    <strong className="font-semibold text-zinc-800 dark:text-zinc-200">
                      {fullName}
                    </strong>
                  </span>
                </div>

                <h1 className="mt-5 bg-gradient-to-br from-zinc-900 via-zinc-800 to-indigo-600 bg-clip-text text-3xl font-extrabold tracking-tight text-transparent dark:from-white dark:via-zinc-100 dark:to-indigo-400 sm:text-5xl lg:text-[3.15rem] lg:leading-[1.12]">
                  {heroHeadline}
                </h1>

                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
                  {heroDescription}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/#projects"
                  className="inline-flex items-center gap-2 rounded-full bg-zinc-900 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-100"
                >
                  Lihat Proyek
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
                  className="inline-flex items-center gap-2 rounded-full border border-zinc-300/90 bg-white/80 px-5 py-3 text-sm font-semibold text-zinc-900 shadow-sm transition hover:border-zinc-400 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900/80 dark:text-white dark:hover:border-zinc-600 dark:hover:bg-zinc-800"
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
                  Unduh CV
                </a>

                <Link
                  href="/#contact"
                  className="inline-flex items-center gap-1.5 rounded-full px-4 py-3 text-sm font-semibold text-zinc-700 transition hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800/70 dark:hover:text-white"
                >
                  Diskusi Proyek
                </Link>
              </div>
            </div>
          </BentoCard>
        </motion.div>

        {/* Row 1 Right: Dedicated Portrait Photo Card */}
        <motion.div variants={cardVariants} className="md:col-span-6 lg:col-span-4">
          <BentoCard reveal={false} className="h-full min-h-[340px] sm:min-h-[380px]">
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
                <div className="relative z-10 flex flex-1 w-full items-end justify-center px-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={avatarUrl}
                    alt={fullName}
                    className="h-full max-h-[380px] lg:max-h-[410px] w-full origin-bottom scale-[1.08] object-contain object-bottom drop-shadow-[0_12px_28px_rgba(79,70,229,0.22)] transition-transform duration-500 ease-out group-hover/bento:scale-[1.12]"
                  />
                </div>
              ) : (
                <div className="relative z-10 flex h-full w-full flex-col items-center justify-center px-6 pb-8 text-center">
                  <div className="flex h-28 w-28 items-center justify-center rounded-full border border-indigo-300/60 bg-gradient-to-br from-indigo-500/20 via-purple-500/20 to-pink-500/20 text-3xl font-extrabold tracking-tight text-indigo-700 shadow-inner dark:border-indigo-400/30 dark:text-indigo-200">
                    {getInitials(fullName)}
                  </div>
                  <p className="mt-4 text-sm font-bold text-zinc-900 dark:text-white">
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

        {/* Row 2 Card A: Fokus & Spesialisasi */}
        <motion.div variants={cardVariants} className="md:col-span-6 lg:col-span-4">
          <BentoCard reveal={false} className="h-full p-6">
            <div className="flex h-full flex-col justify-between gap-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Bidang Keahlian
                </p>
                <h2 className="mt-1 text-lg font-bold text-zinc-900 dark:text-white">
                  Fokus &amp; Spesialisasi
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                  Terbuka untuk kolaborasi freelance, full-time remote, dan konsultasi arsitektur sistem.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {specializations.map((spec) => (
                  <span
                    key={spec}
                    className="rounded-xl border border-zinc-200/80 bg-zinc-100/70 px-3 py-1.5 text-xs font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-800/70 dark:text-zinc-300"
                  >
                    {spec}
                  </span>
                ))}
              </div>
            </div>
          </BentoCard>
        </motion.div>

        {/* Row 2 Card B: Jejaring & Kontak Cepat */}
        <motion.div variants={cardVariants} className="md:col-span-3 lg:col-span-4">
          <BentoCard reveal={false} className="h-full p-6">
            <div className="flex h-full flex-col justify-between gap-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Terhubung Langsung
                </p>
                <h2 className="mt-1 text-lg font-bold text-zinc-900 dark:text-white">
                  Jejaring &amp; Kontak Cepat
                </h2>
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/social flex flex-col items-center justify-center gap-2 rounded-2xl border border-zinc-200/80 bg-zinc-50/70 p-3.5 text-xs font-semibold text-zinc-700 transition hover:border-indigo-300 hover:bg-white hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-950/50 dark:text-zinc-300 dark:hover:border-indigo-500/40 dark:hover:bg-zinc-900 dark:hover:text-white"
                >
                  <svg
                    className="h-5 w-5 transition-transform duration-200 group-hover/social:scale-110"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                      clipRule="evenodd"
                    />
                  </svg>
                  GitHub
                </a>

                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/social flex flex-col items-center justify-center gap-2 rounded-2xl border border-zinc-200/80 bg-zinc-50/70 p-3.5 text-xs font-semibold text-zinc-700 transition hover:border-indigo-300 hover:bg-white hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-950/50 dark:text-zinc-300 dark:hover:border-indigo-500/40 dark:hover:bg-zinc-900 dark:hover:text-white"
                >
                  <svg
                    className="h-5 w-5 transition-transform duration-200 group-hover/social:scale-110"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"
                      clipRule="evenodd"
                    />
                  </svg>
                  LinkedIn
                </a>

                <a
                  href={emailHref}
                  className="group/social flex flex-col items-center justify-center gap-2 rounded-2xl border border-zinc-200/80 bg-zinc-50/70 p-3.5 text-xs font-semibold text-zinc-700 transition hover:border-indigo-300 hover:bg-white hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-950/50 dark:text-zinc-300 dark:hover:border-indigo-500/40 dark:hover:bg-zinc-900 dark:hover:text-white"
                >
                  <svg
                    className="h-5 w-5 transition-transform duration-200 group-hover/social:scale-110"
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
                  Email
                </a>
              </div>
            </div>
          </BentoCard>
        </motion.div>

        {/* Row 2 Card C: Ringkasan Portofolio */}
        <motion.div variants={cardVariants} className="md:col-span-3 lg:col-span-4">
          <BentoCard reveal={false} className="h-full p-6">
            <div className="flex h-full flex-col justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Ringkasan Portofolio
                </p>
                <h2 className="mt-1 text-lg font-bold text-zinc-900 dark:text-white">
                  Highlight &amp; Pencapaian
                </h2>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-zinc-200/70 bg-zinc-50/80 p-3 dark:border-zinc-800/80 dark:bg-zinc-950/50"
                  >
                    <p className={`text-xl font-extrabold tracking-tight ${stat.accent}`}>
                      {stat.value}
                    </p>
                    <p className="mt-0.5 text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </BentoCard>
        </motion.div>
      </motion.div>
    </section>
  );
}
