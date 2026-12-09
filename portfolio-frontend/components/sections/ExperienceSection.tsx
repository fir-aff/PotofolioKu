"use client";

import { motion } from "framer-motion";
import { getStorageUrl } from "@/lib/api";
import type { Achievement, Experience } from "@/lib/types";
import { BentoCard, SectionHeader } from "@/components/bento/MotionPrimitives";

interface ExperienceSectionProps {
  experiences: Experience[];
  achievements: Achievement[];
}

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

function formatDate(dateStr: string): string {
  const options: Intl.DateTimeFormatOptions = { year: "numeric", month: "long" };
  return new Date(dateStr).toLocaleDateString("id-ID", options);
}

export default function ExperienceSection({
  experiences,
  achievements,
}: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8 sm:py-16"
    >
      <SectionHeader
        badge="Rekam Jejak"
        title="Pengalaman & Sertifikasi"
        description="Perjalanan karier, kontribusi organisasi, serta sertifikasi dan penghargaan yang telah diraih."
      />

      <div className="grid gap-10 lg:grid-cols-12">
        {/* Vertical Timeline for Experiences */}
        <div className="lg:col-span-7">
          <BentoCard interactive={false} className="p-6 sm:p-8">
            <div className="mb-6 flex items-center justify-between border-b border-zinc-200/70 pb-4 dark:border-zinc-800/70">
              <h3 className="text-lg font-bold text-zinc-900 dark:text-white">
                Riwayat &amp; Pengalaman
              </h3>
              <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-semibold text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
                {experiences.length}
              </span>
            </div>

            {experiences.length === 0 ? (
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                Belum ada riwayat pengalaman.
              </p>
            ) : (
              <div className="relative space-y-8 border-l border-zinc-200/90 pl-6 dark:border-zinc-800">
                {experiences.map((exp, idx) => {
                  const fallbackColor =
                    exp.type === "Pekerjaan"
                      ? "emerald"
                      : exp.type === "Asisten Lab"
                      ? "purple"
                      : "blue";
                  const badgeColor =
                    BADGE_COLOR_CLASSES[exp.type_color ?? fallbackColor] ??
                    BADGE_COLOR_CLASSES.blue;

                  return (
                    <motion.div
                      key={exp.id}
                      initial={{ opacity: 0, x: -12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        duration: 0.4,
                        delay: Math.min(idx * 0.06, 0.24),
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="relative rounded-2xl border border-zinc-200/60 bg-zinc-50/70 p-4 transition-colors hover:border-zinc-300/80 hover:bg-white dark:border-zinc-800/70 dark:bg-zinc-950/40 dark:hover:border-zinc-700/80 dark:hover:bg-zinc-900/60"
                    >
                      {/* Timeline Node */}
                      <span className="absolute -left-[33px] top-5 flex h-4 w-4 items-center justify-center rounded-full border border-zinc-300 bg-white dark:border-zinc-700 dark:bg-zinc-950">
                        <span className="h-2 w-2 rounded-full bg-indigo-500" />
                      </span>

                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${badgeColor}`}
                        >
                          {exp.type}
                        </span>
                        <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                          {formatDate(exp.start_date)} &ndash;{" "}
                          {exp.end_date ? formatDate(exp.end_date) : "Sekarang"}
                        </span>
                      </div>

                      <h4 className="mt-3 text-base font-bold text-zinc-900 dark:text-white">
                        {exp.title_role}
                      </h4>
                      <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                        {exp.company_organization}
                      </p>

                      <p className="mt-2.5 whitespace-pre-line text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                        {exp.description}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </BentoCard>
        </div>

        {/* Achievements & Certifications Grid */}
        <div className="lg:col-span-5">
          <div className="mb-4 flex items-center justify-between px-1">
            <h3 className="text-lg font-bold text-zinc-900 dark:text-white">
              Penghargaan &amp; Sertifikasi
            </h3>
            <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-semibold text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
              {achievements.length}
            </span>
          </div>

          {achievements.length === 0 ? (
            <BentoCard className="p-8 text-center">
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                Belum ada penghargaan atau sertifikasi yang ditambahkan.
              </p>
            </BentoCard>
          ) : (
            <div className="grid gap-4">
              {achievements.map((achievement, idx) => {
                const fileUrl = getStorageUrl(achievement.certificate_file);
                const isPdf = Boolean(
                  achievement.certificate_file?.toLowerCase().endsWith(".pdf")
                );

                return (
                  <BentoCard
                    key={achievement.id}
                    delay={Math.min(idx * 0.06, 0.24)}
                    className="p-5"
                  >
                    <div className="flex flex-col justify-between gap-4">
                      <div>
                        <span className="inline-flex items-center rounded-full border border-amber-200/80 bg-amber-50/90 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700 dark:border-amber-500/25 dark:bg-amber-500/10 dark:text-amber-300">
                          {formatDate(achievement.date_received)}
                        </span>

                        <h4 className="mt-3 text-base font-bold text-zinc-900 dark:text-white">
                          {achievement.title}
                        </h4>
                        <p className="mt-1 text-sm font-medium text-indigo-600 dark:text-indigo-400">
                          {achievement.issuer}
                        </p>

                        {fileUrl && !isPdf && (
                          <a
                            href={fileUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group/cert mt-3.5 block overflow-hidden rounded-2xl border border-zinc-200/70 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950/40"
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={fileUrl}
                              alt={`Sertifikat ${achievement.title}`}
                              className="aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover/cert:scale-[1.03]"
                            />
                          </a>
                        )}
                      </div>

                      {(fileUrl || achievement.credential_url) && (
                        <div className="flex flex-wrap items-center gap-2 border-t border-zinc-200/70 pt-3 dark:border-zinc-800/70">
                          {fileUrl && (
                            <a
                              href={fileUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-full bg-zinc-100 px-3 py-1.5 text-xs font-medium text-zinc-700 transition hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700"
                            >
                              {isPdf ? "Lihat Sertifikat (PDF)" : "Lihat Sertifikat"}
                            </a>
                          )}
                          {achievement.credential_url && (
                            <a
                              href={achievement.credential_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-medium text-indigo-700 transition hover:bg-indigo-100 dark:bg-indigo-500/15 dark:text-indigo-300 dark:hover:bg-indigo-500/25"
                            >
                              Kredensial ↗
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </BentoCard>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
