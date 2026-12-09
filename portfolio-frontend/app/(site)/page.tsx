import FullBentoHome from "@/components/bento/FullBentoHome";
import {
  getAchievements,
  getExperiences,
  getProfileSetting,
  getProjects,
  getSkills,
} from "@/sanity/lib/queries";

export default async function Home() {
  const [profile, skills, projects, experiences, achievements] =
    await Promise.all([
      getProfileSetting(),
      getSkills(),
      getProjects(),
      getExperiences(),
      getAchievements(),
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
