"use client";

import { Menu, X, ChevronDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, memo } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { siteConfig } from "@/src/config/site";

const actualitesLinks = [
  { label: "Blog", href: "/actualites/blog" },
  { label: "Évènements", href: "/actualites/evenements" },
  { label: "Bibliothèque", href: "/actualites/bibliotheque" },
];

const mobileLinks = [
  { label: "Accueil", href: "/" },
  { label: "À propos", href: "/a-propos" },
  ...actualitesLinks,
  { label: "Projets", href: "/projets" },
  { label: "Contacts", href: "/contacts" },
];

const linkBase =
  "relative py-2 text-[0.95rem] font-semibold text-brand-violet hover:text-brand-royal " +
  "after:absolute after:left-0 after:-bottom-0.5 after:h-0.5 after:w-full after:origin-left " +
  "after:scale-x-0 after:rounded-full after:bg-brand-gold after:transition-transform " +
  "after:duration-300 hover:after:scale-x-100";

function Navbar() {
  const pathname = usePathname();

  // Le menu est « ouvert pour cette page » : il se referme tout seul à chaque navigation.
  const [openedAt, setOpenedAt] = useState<string | null>(null);
  const isOpen = openedAt === pathname;
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Bloque le défilement de la page quand le menu mobile est ouvert.
  useEffect(() => {
    if (!isOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenedAt(null);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen]);

  const isActive = (path: string) =>
    path === "/" ? pathname === "/" : pathname === path || pathname.startsWith(`${path}/`);

  const isActualitesActive = pathname.startsWith("/actualites");
  const activeClass = "text-brand-royal after:scale-x-100";

  return (
    <>
    <nav
      className={`sticky top-0 z-50 bg-white/90 backdrop-blur-md transition-shadow duration-300 ${
        scrolled ? "shadow-[0_8px_30px_-12px_rgb(61_8_123/0.25)]" : "shadow-none"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-20 md:px-8">
        {/* Logo */}
        <Link href="/" aria-label="Ensemble, on décolle — Accueil" className="flex shrink-0 items-center">
          <Image
            src={siteConfig.logo}
            alt="Ensemble, on décolle"
            width={1000}
            height={467}
            sizes="(max-width: 640px) 110px, 140px"
            priority
            className="h-11 w-auto transition-transform duration-300 hover:scale-[1.03] sm:h-14"
          />
        </Link>

        {/* Desktop */}
        <ul className="hidden items-center gap-6 md:flex lg:gap-9">
          <li>
            <Link href="/" className={`${linkBase} ${isActive("/") ? activeClass : ""}`}>
              Accueil
            </Link>
          </li>

          <li>
            <Link href="/a-propos" className={`${linkBase} ${isActive("/a-propos") ? activeClass : ""}`}>
              À propos
            </Link>
          </li>

          {/* Actualités */}
          <li className="group relative">
            <Link
              href="/actualites/blog"
              className={`${linkBase} flex items-center gap-1 ${isActualitesActive ? activeClass : ""}`}
            >
              Actualités
              <ChevronDown
                size={16}
                className="transition-transform duration-300 group-hover:rotate-180 group-focus-within:rotate-180"
              />
            </Link>

            {/* Dropdown */}
            <div
              className="invisible absolute left-1/2 top-full z-50 w-52 -translate-x-1/2 translate-y-2 pt-3 opacity-0
                         transition-all duration-300 group-focus-within:visible group-focus-within:translate-y-0
                         group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100"
            >
              <ul className="overflow-hidden rounded-2xl bg-white py-2 shadow-lift ring-1 ring-brand-violet/10">
                {actualitesLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={`block px-5 py-2.5 text-sm font-semibold transition-colors ${
                        isActive(link.href)
                          ? "bg-brand-mist text-brand-royal"
                          : "text-brand-violet hover:bg-brand-mist hover:text-brand-royal"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </li>

          <li>
            <Link href="/projets" className={`${linkBase} ${isActive("/projets") ? activeClass : ""}`}>
              Projets
            </Link>
          </li>

          <li>
            <Link
              href="/contacts"
              className="rounded-full bg-brand-gold px-5 py-2 text-[0.95rem] font-semibold text-brand-violet shadow-soft
                         hover:-translate-y-0.5 hover:bg-brand-gold-light hover:shadow-lift active:translate-y-0"
            >
              Contacts
            </Link>
          </li>
        </ul>

        {/* Bouton mobile */}
        <button
          type="button"
          onClick={() => setOpenedAt(isOpen ? null : pathname)}
          className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-full text-brand-violet hover:bg-brand-mist md:hidden"
          aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>
    </nav>

      {/* Menu mobile (hors du <nav> : backdrop-filter y casserait le position:fixed) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="overlay"
            className="fixed inset-0 z-[60] bg-brand-violet/50 backdrop-blur-sm md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setOpenedAt(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Menu principal"
              className="absolute right-0 top-0 flex h-full w-[min(20rem,85vw)] flex-col gap-1 overflow-y-auto bg-white p-6 shadow-2xl"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 32, stiffness: 320 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setOpenedAt(null)}
                className="mb-4 inline-flex h-11 w-11 items-center justify-center self-end rounded-full text-brand-violet hover:bg-brand-mist"
                aria-label="Fermer le menu"
              >
                <X size={26} />
              </button>

              {mobileLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 + i * 0.04, duration: 0.4 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setOpenedAt(null)}
                    className={`block rounded-xl px-4 py-3 text-lg font-semibold ${
                      isActive(link.href)
                        ? "bg-brand-mist text-brand-royal"
                        : "text-brand-violet hover:bg-brand-mist"
                    } ${actualitesLinks.some((l) => l.href === link.href) ? "ml-4 text-base" : ""}`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}

              <Link
                href="/contacts"
                className="mt-auto rounded-full bg-brand-gold px-6 py-3 text-center font-semibold text-brand-violet shadow-soft hover:bg-brand-gold-light"
              >
                Nous contacter
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default memo(Navbar);
