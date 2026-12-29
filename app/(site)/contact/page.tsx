import ContactPageClient from "@/components/ContactPageClient";
import { getProfileSetting } from "@/sanity/lib/queries";

export default async function ContactPage() {
  const profile = await getProfileSetting();

  return (
    <ContactPageClient
      githubUrl={profile?.github_url}
      linkedinUrl={profile?.linkedin_url}
    />
  );
}
