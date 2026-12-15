import Image from "next/image";
import Link from "next/link";
import { Music2 } from "lucide-react";
import { FaLinkedin, FaInstagram } from "react-icons/fa6";
import { FaFacebook } from "react-icons/fa";
import { navLinks, siteConfig } from "@/src/config/site";

const socials = [
  { label: "Facebook", icon: <FaFacebook size={18} />, href: siteConfig.socials.facebook },
  { label: "Instagram", icon: <FaInstagram size={18} />, href: siteConfig.socials.instagram },
  { label: "LinkedIn", icon: <FaLinkedin size={18} />, href: siteConfig.socials.linkedin },
  { label: "TikTok", icon: <Music2 size={18} />, href: siteConfig.socials.tiktok },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-violet text-white pt-14 pb-8 sm:pt-16">
      <div className="max-w-7xl mx-auto px-4 md:px-8">

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 mb-12">

          {/* Logo + desc */}
          <div>

            <Link href="/" aria-label="Accueil" className="mb-5 inline-block">
              <Image
                src={siteConfig.logoWhite}
                alt={siteConfig.movement}
                width={1000}
                height={467}
                sizes="220px"
                className="h-auto w-48 sm:w-56"
              />
            </Link>

            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-brand-gold">
              {siteConfig.tagline}
            </p>

            <p className="text-white/75 text-sm mb-5 max-w-sm">
              {siteConfig.mission}
            </p>

            {/* Socials */}
            <div className="flex gap-4">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="text-white/75 hover:text-brand-gold hover:-translate-y-0.5"
                >
                  {social.icon}
                </a>
              ))}
            </div>

          </div>

          {/* Menu */}
          <div className="flex flex-col items-start text-left lg:items-center lg:text-center">

            <h3 className="font-display font-semibold text-lg mb-4">
              Menus
            </h3>

            <ul className="space-y-2.5 text-white/75 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-brand-gold hover:translate-x-1 inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>

            <h3 className="text-base mb-5 text-white/75 font-sans font-normal leading-relaxed">
              N&apos;hésitez pas à nous contacter pour discuter de vos projets
              et découvrir comment nous pouvons vous aider.
            </h3>

            <Link
              href="/contacts"
              className="
                inline-block
                bg-brand-gold
                text-brand-violet
                px-6 py-3
                rounded-full
                font-semibold
                shadow-soft
                hover:bg-brand-gold-light
                hover:-translate-y-0.5
                hover:shadow-lift
                cursor-pointer
              "
            >
              NOUS CONTACTER
            </Link>

          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/15 pt-6 text-center text-sm text-white/60">
          © {year} {siteConfig.movement}. Tous droits réservés
        </div>

      </div>
    </footer>
  );
}
