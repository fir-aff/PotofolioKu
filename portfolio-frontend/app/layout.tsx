import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ThemeProvider } from "@/components/ThemeProvider";
import { LanguageProvider } from "@/components/LanguageProvider";
import { getApiUrl } from "@/lib/api";
import type { ProfileSetting } from "@/lib/types";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Professional Portfolio | Bento Modern CMS",
  description:
    "Senior Fullstack Developer Portfolio powered by Laravel 11 Headless CMS & Next.js App Router.",
};

async function getProfileSetting(): Promise<ProfileSetting | null> {
  const apiUrl = getApiUrl();
  try {
    const res = await fetch(`${apiUrl}/api/profile`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return null;
    return (await res.json()) as ProfileSetting;
  } catch {
    return null;
  }
}

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('portfolio-theme');var d=t==='dark'||(t!=='light'&&window.matchMedia('(prefers-color-scheme: dark)').matches);var r=document.documentElement;if(d){r.classList.add('dark');r.style.colorScheme='dark';}else{r.classList.remove('dark');r.style.colorScheme='light';}}catch(e){}})();`;

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const profile = await getProfileSetting();

  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="relative min-h-full flex flex-col bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50 selection:bg-indigo-500/20 selection:text-indigo-600 dark:selection:text-indigo-300">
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
      </body>
    </html>
  );
}
