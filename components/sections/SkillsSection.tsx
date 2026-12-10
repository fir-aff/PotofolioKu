"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { getStorageUrl } from "@/lib/api";
import type { Skill } from "@/lib/types";
import { BentoCard, SectionHeader } from "@/components/bento/MotionPrimitives";

interface SkillsSectionProps {
  skills: Skill[];
}

const DEFAULT_CATEGORIES = ["Hard Skill", "Soft Skill", "Tools"] as const;

function SkillIcon({ skill }: { skill: Skill }) {
  const fileUrl = getStorageUrl(skill.icon_file);
  if (fileUrl) {
    return (
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-zinc-200/70 bg-zinc-50 p-2 dark:border-zinc-800 dark:bg-zinc-950/60">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={fileUrl}
          alt={skill.name}
          className="h-full w-full object-contain"
        />
      </div>
    );
  }

  const trimmedSvg = skill.icon_svg?.trim() ?? "";
  if (trimmedSvg && trimmedSvg.toLowerCase().includes("<svg")) {
    return (
      <div
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-zinc-200/70 bg-zinc-50 p-2 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-200 [&>svg]:h-full [&>svg]:w-full"
        dangerouslySetInnerHTML={{ __html: trimmedSvg }}
      />
    );
  }

  return (
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-zinc-200/70 bg-zinc-100 text-xs font-bold text-zinc-500 dark:border-zinc-800 dark:bg-zinc-800 dark:text-zinc-300">
      {skill.name.slice(0, 2).toUpperCase()}
    </div>
  );
}

export default function SkillsSection({ skills }: SkillsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("Semua");

  const categories = useMemo(() => {
    const dynamicCats = Array.from(new Set(skills.map((s) => s.category).filter(Boolean)));
    const ordered = [
      ...DEFAULT_CATEGORIES.filter((c) => dynamicCats.includes(c)),
      ...dynamicCats.filter((c) => !DEFAULT_CATEGORIES.includes(c as (typeof DEFAULT_CATEGORIES)[number])),
    ];
    return ["Semua", ...ordered];
  }, [skills]);

  const groupedSkills = useMemo(() => {
    const groups: Record<string, Skill[]> = {};
    for (const skill of skills) {
      if (selectedCategory !== "Semua" && skill.category !== selectedCategory) continue;
      if (!groups[skill.category]) groups[skill.category] = [];
      groups[skill.category].push(skill);
    }
    return Object.entries(groups);
  }, [skills, selectedCategory]);

  return (
    <section id="skills" className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8 sm:py-16">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeader
          badge="Keahlian & Tech Stack"
          title="Keahlian & Perangkat"
          description="Kombinasi keahlian teknis, keamanan siber, desain antarmuka, dan perangkat modern yang saya gunakan sehari-hari."
        />

        {/* Interactive Category Tabs */}
        {skills.length > 0 && (
          <div className="mb-10 flex flex-wrap gap-1.5 rounded-2xl border border-zinc-200/80 bg-white/75 p-1.5 backdrop-blur-md dark:border-zinc-800/80 dark:bg-zinc-900/60">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`relative rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? "text-white dark:text-zinc-950"
                      : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="skills-filter-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-xl bg-zinc-900 dark:bg-white"
                    />
                  )}
                  {cat}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {skills.length === 0 ? (
        <BentoCard className="p-10 text-center">
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Belum ada data keahlian yang ditambahkan.
          </p>
        </BentoCard>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {groupedSkills.map(([category, items], groupIdx) => (
            <BentoCard
              key={category}
              delay={groupIdx * 0.06}
              className={`p-6 ${
                groupedSkills.length === 1 ? "md:col-span-2 lg:col-span-3" : ""
              }`}
            >
              <div className="flex items-center justify-between border-b border-zinc-200/70 pb-3.5 dark:border-zinc-800/70">
                <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-800 dark:text-zinc-200">
                  {category}
                </h3>
                <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-[11px] font-semibold text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
                  {items.length}
                </span>
              </div>

              <div
                className={`mt-4 grid gap-3 ${
                  groupedSkills.length === 1 ? "sm:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"
                }`}
              >
                {items.map((skill) => (
                  <motion.div
                    key={skill.id}
                    whileHover={{ x: 3 }}
                    transition={{ duration: 0.16, ease: "easeOut" }}
                    className="flex items-center gap-3 rounded-2xl border border-zinc-200/60 bg-zinc-50/70 p-2.5 transition-colors hover:border-indigo-300/70 hover:bg-white dark:border-zinc-800/70 dark:bg-zinc-950/40 dark:hover:border-indigo-500/40 dark:hover:bg-zinc-900/70"
                  >
                    <SkillIcon skill={skill} />
                    <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                      {skill.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </BentoCard>
          ))}
        </div>
      )}
    </section>
  );
}
