import Image from "next/image";
import Link from "next/link";

export default function Objectif() {
  return (
    <section className="bg-brand-mist section-y">
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid md:grid-cols-2 gap-10 items-center">
        
        {/* Image */}
        <div className="relative w-full aspect-[4/3] md:aspect-auto md:h-[420px] overflow-hidden rounded-3xl shadow-lift">
          <Image
            src="/assets/images/Objectif.jpg" 
            alt="Objectif"
            fill
            className="object-cover transition-transform duration-700 hover:scale-105"
          />
        </div>

        {/* Texte */}
        <div>
          <h2 className="title-section font-extrabold text-brand-violet mb-4">
            NOTRE OBJECTIF
          </h2>

          <p className="text-brand-ink/80 mb-4">
            Inspirer et faire comprendre que tout est accessible sans argent,
            mais avec volonté et accompagnement.
          </p>

          <p className="text-brand-ink/80 mb-4">
            Trop de jeunes talentueux se découragent faute de soutien.
          </p>

          <p className="text-brand-ink/80 mb-6">
            Nous existons pour combler ce vide : relier les jeunes qui ont des
            idées à ceux qui ont les moyens de les concrétiser. Ici, pas de
            promesses vides, pas de frais cachés — juste une communauté
            d’entraide et d’opportunités.
          </p>

          <Link
            href="/a-propos"
            className="inline-block bg-brand-gold text-brand-violet px-6 py-3 rounded-full font-semibold shadow-soft hover:bg-brand-gold-light hover:-translate-y-0.5 hover:shadow-lift cursor-pointer"
          >
            EN SAVOIR PLUS
          </Link>
        </div>

      </div>
    </section>
  );
}