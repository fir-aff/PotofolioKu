import { getApiUrl } from "@/lib/api";
import type {
  Achievement,
  Experience,
  ProfileSetting,
  Project,
  ProjectCategory,
  Skill,
} from "@/lib/types";
import HeroBentoSection from "@/components/sections/HeroBentoSection";
import SkillsSection from "@/components/sections/SkillsSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import ContactSection from "@/components/sections/ContactSection";

async function fetchJsonArray<T>(endpoint: string): Promise<T[]> {
  const apiUrl = getApiUrl();
  try {
    const res = await fetch(`${apiUrl}${endpoint}`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) {
      throw new Error(`Failed to fetch ${endpoint}: ${res.status}`);
    }
    return (await res.json()) as T[];
  } catch (error) {
    console.error(`Error fetching ${endpoint}:`, error);
    return [];
  }
}

async function fetchProfile(): Promise<ProfileSetting | null> {
  const apiUrl = getApiUrl();
  try {
    const res = await fetch(`${apiUrl}/api/profile`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return null;
    return (await res.json()) as ProfileSetting;
  } catch (error) {
    console.error("Error fetching /api/profile:", error);
    return null;
  }
}

export default async function Home() {
  const [profile, skills, projects, categories, experiences, achievements] =
    await Promise.all([
      fetchProfile(),
      fetchJsonArray<Skill>("/api/skills"),
      fetchJsonArray<Project>("/api/projects"),
      fetchJsonArray<ProjectCategory>("/api/project-categories"),
      fetchJsonArray<Experience>("/api/experiences"),
      fetchJsonArray<Achievement>("/api/achievements"),
    ]);

  const fallbackCvUrl = process.env.NEXT_PUBLIC_CV_URL || "/cv.pdf";

  return (
    <div className="flex flex-col">
      <HeroBentoSection
        profile={profile}
        fallbackCvUrl={fallbackCvUrl}
        projectCount={projects.length}
        skillCount={skills.length}
        experienceCount={experiences.length}
        achievementCount={achievements.length}
      />
      <SkillsSection skills={skills} />
      <ProjectsSection projects={projects} categories={categories} />
      <ExperienceSection
        experiences={experiences}
        achievements={achievements}
      />
      <ContactSection
        githubUrl={profile?.github_url}
        linkedinUrl={profile?.linkedin_url}
      />
    </div>
  );
}
