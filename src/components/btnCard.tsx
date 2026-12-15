import Link from "next/link";

export function BtnCard({
  text,
  href = "/contacts",
}: {
  text: string;
  href?: string;
}) {
  return (
    <Link
      href={href}
      className="
        inline-flex items-center justify-center text-center
        w-full sm:w-auto
        rounded-full
        bg-brand-gold text-brand-violet
        font-semibold
        px-6 py-3
        text-sm sm:text-base
        shadow-soft
        hover:bg-brand-gold-light hover:-translate-y-1 hover:shadow-lift
        active:translate-y-0 active:scale-95
      "
    >
      {text}
    </Link>
  );
}
