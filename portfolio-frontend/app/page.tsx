import { getApiUrl } from "@/lib/api";
import type {
  Achievement,
  Experience,
  ProfileSetting,
  Project,
  Skill,
} from "@/lib/types";
import FullBentoHome from "@/components/bento/FullBentoHome";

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
  const [profile, skills, projects, experiences, achievements] =
    await Promise.all([
      fetchProfile(),
      fetchJsonArray<Skill>("/api/skills"),
      fetchJsonArray<Project>("/api/projects"),
      fetchJsonArray<Experience>("/api/experiences"),
      fetchJsonArray<Achievement>("/api/achievements"),
    ]);

  const fallbackCvUrl = process.env.NEXT_PUBLIC_CV_URL || "/cv.pdf";

  return (
    <FullBentoHome
      profile={profile}
      skills={skills}
      projects={projects}
      experiences={experiences}
      achievements={achievements}
      fallbackCvUrl={fallbackCvUrl}
    />
  );
}
