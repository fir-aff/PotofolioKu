import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ThemeProvider } from "@/components/ThemeProvider";
import { LanguageProvider } from "@/components/LanguageProvider";
import { getProfileSetting } from "@/sanity/lib/queries";

export default async function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const profile = await getProfileSetting();

  return (
    <>
      {/* Subtle Bento Grid & Ambient Glow Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        <div className="bento-grid-bg absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_85%)]" />
        <div className="absolute -top-40 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-indigo-500/15 via-purple-500/10 to-pink-500/10 blur-3xl dark:from-indigo-500/15 dark:via-purple-500/10 dark:to-pink-500/5" />
        <div className="absolute bottom-0 right-0 h-[360px] w-[520px] rounded-full bg-gradient-to-tl from-emerald-500/10 via-sky-500/5 to-transparent blur-3xl" />
      </div>

      <ThemeProvider>
        <LanguageProvider>
          <Navbar brandName={profile?.brand_name} />
          <main className="flex flex-1 w-full flex-col">{children}</main>
          <Footer
            brandName={profile?.brand_name}
            githubUrl={profile?.github_url}
            linkedinUrl={profile?.linkedin_url}
          />
        </LanguageProvider>
      </ThemeProvider>
    </>
  );
}
