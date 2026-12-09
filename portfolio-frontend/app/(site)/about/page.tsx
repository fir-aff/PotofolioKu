import AboutContentClient from "@/components/AboutContentClient";
import {
  getAchievements,
  getExperiences,
  getSkills,
} from "@/sanity/lib/queries";

export default async function AboutPage() {
  const [experiences, skills, achievements] = await Promise.all([
    getExperiences(),
    getSkills(),
    getAchievements(),
  ]);

  return (
    <AboutContentClient
      experiences={experiences}
      skills={skills}
      achievements={achievements}
    />
  );
}
