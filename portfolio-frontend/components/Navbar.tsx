"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { ScrollProgressBar } from "@/components/bento/MotionPrimitives";

const NAVIGATION = [
  { name: "Home", id: "home", href: "/#home" },
  { name: "Skills", id: "skills", href: "/#skills" },
  { name: "Projects", id: "projects", href: "/#projects" },
  { name: "Experience", id: "experience", href: "/#experience" },
  { name: "Contact", id: "contact", href: "/#contact" },
] as const;

const ISLAND_SPRING = {
  type: "spring" as const,
  stiffness: 340,
  damping: 30,
  mass: 0.8,
};

interface NavbarProps {
  brandName?: string | null;
}

export default function Navbar({ brandName }: NavbarProps) {
  const displayBrand = brandName?.trim() || "Portfolio.CMS";
  const brandInitial = displayBrand.slice(0, 1).toUpperCase() + ".";
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");

  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const nextScrolled = latest > 48;
    if (nextScrolled !== isScrolled) {
      setIsScrolled(nextScrolled);
    }
  });

  const isHomePage = pathname === "/";
  const isProjectsRoute = pathname.startsWith("/projects");

  useEffect(() => {
    if (!isHomePage) return;

    const sectionIds = NAVIGATION.map((item) => item.id);

    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      }
    };

    const observer = new IntersectionObserver(handleIntersect, {
      rootMargin: "-35% 0px -55% 0px",
      threshold: 0,
    });

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        observer.observe(el);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, [isHomePage]);

  function getIsActive(itemId: string): boolean {
    if (isProjectsRoute) {
      return itemId === "projects";
    }
    if (isHomePage) {
      return activeSection === itemId;
    }
    return false;
  }

  const activeLabel =
    NAVIGATION.find((item) => getIsActive(item.id))?.name ?? "Menu";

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
              href="/#home"
              onClick={() => isHomePage && setActiveSection("home")}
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
              {NAVIGATION.map((item) => {
                const isActive = getIsActive(item.id);
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={() => {
                      if (isHomePage) setActiveSection(item.id);
                    }}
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

            {/* Quick CTA on Desktop */}
            <div className="hidden md:flex shrink-0 items-center">
              <Link
                href="/#contact"
                onClick={() => isHomePage && setActiveSection("contact")}
                className={`inline-flex items-center gap-2 rounded-full border font-semibold transition ${
                  isScrolled
                    ? "border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-700 hover:bg-emerald-500/20 dark:text-emerald-300"
                    : "border-zinc-200 bg-white px-4 py-1.5 text-xs text-zinc-900 shadow-sm hover:border-indigo-300 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-indigo-500/40 dark:hover:bg-zinc-800"
                }`}
              >
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                {isScrolled ? "Available" : "Hire Me"}
              </Link>
            </div>

            {/* Mobile Controls */}
            <div className="flex items-center gap-2 md:hidden">
              {isScrolled && (
                <span className="rounded-full bg-zinc-100 px-2.5 py-1 text-xs font-semibold text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200">
                  {activeLabel}
                </span>
              )}
              <button
                onClick={() => setIsOpen((prev) => !prev)}
                type="button"
                className={`inline-flex items-center justify-center rounded-full border border-zinc-200/80 bg-white/80 text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-900 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300 dark:hover:bg-zinc-800 ${
                  isScrolled ? "h-8 w-8" : "h-9 w-9 rounded-xl"
                }`}
                aria-controls="mobile-menu"
                aria-expanded={isOpen}
              >
                <span className="sr-only">Open main menu</span>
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
                  {NAVIGATION.map((item) => {
                    const isActive = getIsActive(item.id);
                    return (
                      <Link
                        key={item.id}
                        href={item.href}
                        onClick={() => {
                          if (isHomePage) setActiveSection(item.id);
                          setIsOpen(false);
                        }}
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
