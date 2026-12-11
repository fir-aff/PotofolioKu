"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { getProjectCategoriesList, getProjectImageUrl } from "@/lib/api";
import type { Project, ProjectCategory } from "@/lib/types";
import { BentoCard, SectionHeader } from "@/components/bento/MotionPrimitives";

interface ProjectsSectionProps {
  projects: Project[];
  categories: ProjectCategory[];
}

const REQUIRED_CATEGORIES = [
  "Web Development",
  "Cybersecurity",
  "UI/UX Design",
  "Networking",
];

export default function ProjectsSection({
  projects,
  categories,
}: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<string>("Semua");

  const filterTabs = useMemo(() => {
    const merged = new Set<string>(REQUIRED_CATEGORIES);
    categories.forEach((cat) => {
      if (cat.name) merged.add(cat.name);
    });
    projects.forEach((p) => {
      getProjectCategoriesList(p).forEach((cat) => merged.add(cat));
    });
    return ["Semua", ...Array.from(merged)];
  }, [categories, projects]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "Semua") return projects;
    const target = activeCategory.toLowerCase();
    return projects.filter((project) =>
      getProjectCategoriesList(project).some(
        (cat) => cat.toLowerCase() === target
      )
    );
  }, [projects, activeCategory]);

  return (
    <section
      id="projects"
      className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8 sm:py-16"
    >
      <SectionHeader
        badge="Katalog Karya"
        title="Proyek & Studi Kasus"
        description="Koleksi aplikasi web, riset keamanan siber, desain UI/UX, dan infrastruktur jaringan yang telah saya kerjakan."
      />

      {/* Category Filter Bar with Sliding Indicator */}
      <div className="mb-8 flex flex-wrap items-center gap-2 rounded-2xl border border-zinc-200/80 bg-white/75 p-1.5 backdrop-blur-md dark:border-zinc-800/80 dark:bg-zinc-900/60 w-fit">
        {filterTabs.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`relative rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
                isActive
                  ? "text-white dark:text-zinc-950"
                  : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="projects-category-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute inset-0 -z-10 rounded-xl bg-indigo-600 shadow-sm dark:bg-white"
                />
              )}
              {category}
            </button>
          );
        })}
      </div>

      {/* Projects Grid */}
      {filteredProjects.length === 0 ? (
        <BentoCard className="p-12 text-center">
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Tidak ada proyek ditemukan dalam kategori{" "}
            <span className="font-semibold text-zinc-900 dark:text-zinc-200">
              {activeCategory}
            </span>
            .
          </p>
        </BentoCard>
      ) : (
        <motion.div
          layout
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const thumbnailUrl = getProjectImageUrl(project.image_url);
              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 8 }}
                  transition={{
                    duration: 0.3,
                    delay: Math.min(idx * 0.04, 0.2),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <BentoCard
                    reveal={false}
                    className="group flex h-full flex-col justify-between p-5"
                  >
                    <div className="flex h-full flex-col justify-between">
                      <div>
                        {/* Thumbnail */}
                        <Link
                          href={`/projects/${project.slug}`}
                          className="relative mb-4 block aspect-video overflow-hidden rounded-2xl border border-zinc-200/70 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-800/80"
                        >
                          {thumbnailUrl ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={thumbnailUrl}
                              alt={project.title}
                              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-indigo-500/10 via-purple-500/10 to-pink-500/10 text-xs font-semibold text-zinc-400">
                              No Preview
                            </div>
                          )}

                          {project.is_featured && (
                            <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full border border-amber-300/60 bg-amber-400/90 px-2.5 py-0.5 text-[11px] font-bold text-zinc-950 shadow-sm backdrop-blur-md">
                              <svg
                                className="h-3 w-3"
                                viewBox="0 0 20 20"
                                fill="currentColor"
                                aria-hidden="true"
                              >
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                              </svg>
                              Featured
                            </span>
                          )}
                        </Link>

                        {/* Category & Title */}
                        <div className="flex flex-wrap items-center gap-1.5">
                          {getProjectCategoriesList(project).map((cat) => (
                            <span
                              key={cat}
                              className="inline-flex items-center rounded-full border border-indigo-200/80 bg-indigo-50/80 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700 dark:border-indigo-500/25 dark:bg-indigo-500/10 dark:text-indigo-300"
                            >
                              {cat}
                            </span>
                          ))}
                        </div>

                        <h3 className="mt-3 text-lg font-bold text-zinc-900 transition-colors group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
                          <Link href={`/projects/${project.slug}`}>
                            {project.title}
                          </Link>
                        </h3>

                        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                          {project.short_description}
                        </p>
                      </div>

                      {/* Footer Actions */}
                      <div className="mt-5 flex items-center justify-between border-t border-zinc-200/70 pt-4 dark:border-zinc-800/70">
                        <Link
                          href={`/projects/${project.slug}`}
                          className="inline-flex items-center gap-1.5 rounded-full bg-zinc-900 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-indigo-600 dark:bg-white dark:text-zinc-950 dark:hover:bg-indigo-400 dark:hover:text-white"
                        >
                          Detail
                          <span aria-hidden="true">&rarr;</span>
                        </Link>

                        <div className="flex items-center gap-2">
                          {project.github_url && (
                            <a
                              href={project.github_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 rounded-full border border-zinc-200/80 bg-zinc-50 px-3 py-1.5 text-xs font-medium text-zinc-700 transition hover:border-zinc-300 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-800"
                              title="GitHub Repository"
                            >
                              GitHub
                            </a>
                          )}
                          {project.live_url && (
                            <a
                              href={project.live_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 rounded-full border border-indigo-200/80 bg-indigo-50/70 px-3 py-1.5 text-xs font-medium text-indigo-700 transition hover:bg-indigo-100 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-300 dark:hover:bg-indigo-500/20"
                              title="Live Demo"
                            >
                              Live ↗
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </BentoCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      )}
    </section>
  );
}
