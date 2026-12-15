import Image from "next/image";

export type Pilier = {
  title: string;
  description: string;
  image: string;
};

type Props = {
  pilier: Pilier;
};

export default function PilierCard({ pilier }: Props) {
  return (
    <div
      className="
        group flex h-full flex-col overflow-hidden rounded-3xl
        bg-white shadow-soft ring-1 ring-brand-violet/10
        transition-all duration-500 ease-out
        hover:-translate-y-2 hover:shadow-lift
      "
    >
      {/* Image */}
      <div className="relative h-48 w-full overflow-hidden sm:h-52 md:h-56">
        <Image
          src={pilier.image}
          alt={pilier.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        {/* liseré or de la charte */}
        <span className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-brand-royal via-brand-cyan to-brand-gold" />
      </div>

      {/* Content */}
      <div className="flex-1 p-5 sm:p-6">
        <h3 className="mb-3 text-lg font-semibold tracking-wide text-brand-violet sm:text-xl">
          {pilier.title}
        </h3>

        <p className="text-sm leading-relaxed text-brand-ink/80 sm:text-[15px]">
          {pilier.description}
        </p>
      </div>
    </div>
  );
}
