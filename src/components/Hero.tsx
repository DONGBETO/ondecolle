"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { memo } from "react";

type Props = {
  text?: string;
  title?: string;
  subtitle?: string;
  description?: string;
  buttonText?: string;
  buttonHref?: string;
};

const ease = [0.22, 1, 0.36, 1] as const;

const reveal = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.8, delay, ease },
});

function Hero({
  text = "",
  title = "",
  subtitle = "",
  description = "",
  buttonText = "",
  buttonHref = "/contacts",
}: Props) {
  const compact = !text && !subtitle && !description && !buttonText;

  return (
    // Fond : violet profond de la charte, sans image ni overlay.
    <section
      className={`flex items-center justify-center bg-brand-violet px-4 py-16 text-center text-white sm:px-6 sm:py-20 ${
        compact
          ? "min-h-[40svh]"
          : "min-h-[calc(100svh-4rem)] sm:min-h-[calc(100svh-5rem)]"
      }`}
    >
      <div className="mx-auto max-w-4xl">
        {text && (
          <motion.p
            {...reveal(0.1)}
            className="mb-4 font-display text-lg font-semibold text-white sm:text-xl md:text-2xl"
          >
            {text}
          </motion.p>
        )}

        <motion.h1
          {...reveal(0.2)}
          className="title-hero mb-5 font-display font-extrabold text-brand-gold"
        >
          {title}
        </motion.h1>

        {subtitle && (
          <motion.p
            {...reveal(0.35)}
            className="mb-5 font-display text-lg font-semibold text-brand-cyan sm:text-xl md:text-2xl"
          >
            {subtitle}
          </motion.p>
        )}

        {description && (
          <motion.p
            {...reveal(0.5)}
            className="text-lead mx-auto mb-8 max-w-3xl text-white/85"
          >
            {description}
          </motion.p>
        )}

        {buttonText && (
          <motion.div {...reveal(0.65)}>
            <Link
              href={buttonHref}
              className="inline-block rounded-full bg-brand-gold px-7 py-3.5 text-base font-semibold text-brand-violet shadow-lift
                         hover:-translate-y-1 hover:bg-brand-gold-light hover:shadow-2xl active:translate-y-0 active:scale-95 sm:px-9 sm:text-lg"
            >
              {buttonText}
            </Link>
          </motion.div>
        )}
      </div>
    </section>
  );
}

export default memo(Hero);
