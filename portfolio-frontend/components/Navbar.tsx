"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { ScrollProgressBar } from "@/components/bento/MotionPrimitives";
import { useTheme } from "@/components/ThemeProvider";
import { useLanguage } from "@/components/LanguageProvider";

const ISLAND_SPRING = {
  type: "spring" as const,
  stiffness: 340,
  damping: 30,
  mass: 0.8,
};

interface NavbarProps {
  brandName?: string | null;
}

function ThemeToggleButton({ compact = false }: { compact?: boolean }) {
  const { theme, toggleTheme, mounted } = useTheme();
  const { t } = useLanguage();
  const isDark = mounted ? theme === "dark" : false;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? t.nav.toggleToLight : t.nav.toggleToDark}
      title={isDark ? t.nav.toggleToLight : t.nav.toggleToDark}
      className={`relative inline-flex items-center justify-center rounded-full border border-zinc-200/80 bg-white/80 text-zinc-700 transition-colors hover:border-indigo-300 hover:bg-zinc-50 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-200 dark:hover:border-indigo-500/40 dark:hover:bg-zinc-800 dark:hover:text-white ${
        compact ? "h-8 w-8" : "h-8 w-8 sm:h-9 sm:w-9"
      }`}
    >
      <AnimatePresence mode="wait" initial={false}>
        {isDark ? (
          <motion.svg
            key="sun"
            initial={{ opacity: 0, rotate: -45, scale: 0.7 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 45, scale: 0.7 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="h-4 w-4 text-amber-400"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="2"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z"
            />
          </motion.svg>
        ) : (
          <motion.svg
            key="moon"
            initial={{ opacity: 0, rotate: 45, scale: 0.7 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: -45, scale: 0.7 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="h-4 w-4 text-indigo-600"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="2"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z"
            />
          </motion.svg>
        )}
      </AnimatePresence>
    </button>
  );
}

function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { lang, setLang, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.nav.switchLanguage}
      className={`inline-flex items-center rounded-full border border-zinc-200/80 bg-zinc-100/80 p-0.5 dark:border-zinc-800 dark:bg-zinc-900/80 ${
        compact ? "text-[10px]" : "text-[11px]"
      }`}
    >
      <button
        type="button"
        onClick={() => setLang("id")}
        className={`rounded-full px-2 py-1 font-bold transition-colors ${
          lang === "id"
            ? "bg-zinc-900 text-white shadow-2xs dark:bg-white dark:text-zinc-950"
            : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
        }`}
      >
        ID
      </button>
      <button
        type="button"
        onClick={() => setLang("en")}
        className={`rounded-full px-2 py-1 font-bold transition-colors ${
          lang === "en"
            ? "bg-zinc-900 text-white shadow-2xs dark:bg-white dark:text-zinc-950"
            : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
        }`}
      >
        EN
      </button>
    </div>
  );
}

export default function Navbar({ brandName }: NavbarProps) {
  const displayBrand = brandName?.trim() || "Portfolio.CMS";
  const brandInitial = displayBrand.slice(0, 1).toUpperCase() + ".";
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { t } = useLanguage();

  const navigation = [
    { name: t.nav.home, id: "home", href: "/" },
    { name: t.nav.projects, id: "projects", href: "/projects" },
    { name: t.nav.about, id: "about", href: "/about" },
    { name: t.nav.contact, id: "contact", href: "/contact" },
  ] as const;

  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const nextScrolled = latest > 48;
    if (nextScrolled !== isScrolled) {
      setIsScrolled(nextScrolled);
    }
  });

  function getIsActive(href: string): boolean {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(href);
  }

  const activeLabel =
    navigation.find((item) => getIsActive(item.href))?.name ?? t.nav.menu;

  return (
    <>
      <ScrollProgressBar />
      <header className="pointer-events-none sticky top-0 z-50 flex h-16 w-full items-start justify-center">
        <motion.nav
          layout
          transition={ISLAND_SPRING}
          aria-label="Primary Navigation"
          className={`pointer-events-auto relative flex items-center justify-between backdrop-blur-2xl transition-colors duration-300 ${
            isScrolled
              ? "mt-3 h-12 w-fit max-w-[calc(100%-1.5rem)] gap-2 rounded-full border border-zinc-200/80 bg-white/85 px-2.5 shadow-xl shadow-zinc-950/10 dark:border-white/15 dark:bg-zinc-900/90 dark:shadow-black/50 sm:gap-3 sm:px-3"
              : "h-16 w-full border-b border-zinc-200/60 bg-white/75 px-4 dark:border-zinc-800/60 dark:bg-zinc-950/75 sm:px-6 lg:px-8"
          }`}
        >
          <div
            className={`flex w-full items-center justify-between ${
              isScrolled ? "gap-2 sm:gap-3" : "mx-auto max-w-6xl"
            }`}
          >
            {/* Brand Logo */}
            <Link
              href="/"
              className="group flex shrink-0 items-center gap-2.5"
            >
              <span
                className={`flex items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 font-bold text-white shadow-sm transition-all duration-300 group-hover:scale-105 ${
                  isScrolled ? "h-7 w-7 text-[11px]" : "h-8 w-8 rounded-xl text-xs"
                }`}
              >
                {brandInitial}
              </span>
              <AnimatePresence initial={false}>
                {!isScrolled && (
                  <motion.span
                    initial={{ opacity: 0, width: 0 }}
                    animate={{ opacity: 1, width: "auto" }}
                    exit={{ opacity: 0, width: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden whitespace-nowrap bg-gradient-to-r from-zinc-900 to-zinc-600 bg-clip-text text-lg font-bold tracking-tight text-transparent dark:from-white dark:to-zinc-400"
                  >
                    {displayBrand}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>

            {/* Desktop Navigation */}
            <div
              className={`hidden md:flex md:items-center md:gap-0.5 rounded-full transition-colors ${
                isScrolled
                  ? "p-0.5"
                  : "border border-zinc-200/70 bg-zinc-100/70 p-1 dark:border-zinc-800/80 dark:bg-zinc-900/70"
              }`}
            >
              {navigation.map((item) => {
                const isActive = getIsActive(item.href);
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    className={`relative whitespace-nowrap rounded-full font-medium transition-colors duration-200 ${
                      isScrolled ? "px-3 py-1 text-xs" : "px-4 py-1.5 text-sm"
                    } ${
                      isActive
                        ? "text-white dark:text-zinc-950"
                        : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 -z-10 rounded-full bg-zinc-900 shadow-sm dark:bg-white"
                      />
                    )}
                    {item.name}
                  </Link>
                );
              })}
            </div>

            {/* Desktop Controls: Language, Theme & CTA */}
            <div className="hidden md:flex shrink-0 items-center gap-2">
              <LanguageSwitcher compact={isScrolled} />
              <ThemeToggleButton compact={isScrolled} />
              <Link
                href="/contact"
                className={`inline-flex items-center gap-2 rounded-full border font-semibold transition ${
                  isScrolled
                    ? "border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-700 hover:bg-emerald-500/20 dark:text-emerald-300"
                    : "border-zinc-200 bg-white px-4 py-1.5 text-xs text-zinc-900 shadow-sm hover:border-indigo-300 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-indigo-500/40 dark:hover:bg-zinc-800"
                }`}
              >
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                {isScrolled ? t.nav.available : t.nav.hireMe}
              </Link>
            </div>

            {/* Mobile Controls */}
            <div className="flex items-center gap-1.5 md:hidden">
              {isScrolled && (
                <span className="rounded-full bg-zinc-100 px-2.5 py-1 text-xs font-semibold text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200">
                  {activeLabel}
                </span>
              )}
              <LanguageSwitcher compact />
              <ThemeToggleButton compact />
              <button
                onClick={() => setIsOpen((prev) => !prev)}
                type="button"
                className={`inline-flex items-center justify-center rounded-full border border-zinc-200/80 bg-white/80 text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-900 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300 dark:hover:bg-zinc-800 ${
                  isScrolled ? "h-8 w-8" : "h-9 w-9 rounded-xl"
                }`}
                aria-controls="mobile-menu"
                aria-expanded={isOpen}
              >
                <span className="sr-only">{t.nav.openMenu}</span>
                {isOpen ? (
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="2"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                ) : (
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="2"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                    />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Mobile Menu Dropdown */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                id="mobile-menu"
                initial={{ opacity: 0, y: -8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.96 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className={`absolute left-0 right-0 top-full overflow-hidden border border-zinc-200/80 bg-white/95 p-2 shadow-xl backdrop-blur-2xl md:hidden dark:border-zinc-800/80 dark:bg-zinc-950/95 ${
                  isScrolled ? "mt-2 rounded-3xl" : "rounded-b-3xl border-t-0"
                }`}
              >
                <div className="space-y-1">
                  {navigation.map((item) => {
                    const isActive = getIsActive(item.href);
                    return (
                      <Link
                        key={item.id}
                        href={item.href}
                        onClick={() => setIsOpen(false)}
                        className={`block rounded-2xl px-4 py-2.5 text-sm font-medium transition-colors ${
                          isActive
                            ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-950"
                            : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
                        }`}
                      >
                        {item.name}
                      </Link>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.nav>
      </header>
    </>
  );
}
