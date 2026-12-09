import { getApiUrl } from "@/lib/api";
import type { Achievement, Experience, Skill } from "@/lib/types";
import AboutContentClient from "@/components/AboutContentClient";

async function getAboutData(): Promise<{
  experiences: Experience[];
  skills: Skill[];
  achievements: Achievement[];
}> {
  const apiUrl = getApiUrl();
  try {
    const [expRes, skillRes, achRes] = await Promise.all([
      fetch(`${apiUrl}/api/experiences`, { next: { revalidate: 60 } }),
      fetch(`${apiUrl}/api/skills`, { next: { revalidate: 60 } }),
      fetch(`${apiUrl}/api/achievements`, { next: { revalidate: 60 } }),
    ]);

    if (!expRes.ok || !skillRes.ok || !achRes.ok) {
      throw new Error("Failed to fetch data");
    }

    return {
      experiences: await expRes.json(),
      skills: await skillRes.json(),
      achievements: await achRes.json(),
    };
  } catch (error) {
    console.error("Error fetching about page data:", error);
    return { experiences: [], skills: [], achievements: [] };
  }
}

export default async function AboutPage() {
  const { experiences, skills, achievements } = await getAboutData();

  return (
    <AboutContentClient
      experiences={experiences}
      skills={skills}
      achievements={achievements}
    />
  );
}
