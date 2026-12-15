import Image from "next/image";
import { BtnCard } from "./btnCard";

type Testimonial = {
  text: string;
  name: string;
  image: string;
};

const testimonials: Testimonial[] = [
  {
    text: "Le sport m'a appris à rêver ; Ensemble on décolle m'aide à transformer ces rêves en objectifs. J'y ai appris que chaque progrès demande des efforts et de la persévérance, et que les difficultés nous rendent plus forts.",
    name: "Geoffroy AYIVI",
    image: "/assets/images/testimony/Geofroy.jpeg",
  },
  {
    text: "Ensemble on décolle m'a fait comprendre que ma activité de couture pouvait devenir une vraie entreprise. J'y apprends à valoriser mon savoir-faire et à croire en mes capacités.",
    name: "SOSSOU Elisabeth",
    image: "/assets/images/testimony/SOSSOU.jpeg",
  },
  {
    text: "Je commercialise des produits fabriqués au Bénin et souhaite valoriser le savoir-faire local. Grâce à Ensemble on décolle, je suis davantage motivé à développer mon activité, promouvoir mes articles et contribuer au rayonnement de l’économie locale.",
    name: "YEVOSSA KOSSIALÉ URBAINE",
    image: "/assets/images/testimony/urbaine.jpeg",
  },
  {
    text: "Je suis cordonnier et souhaite valoriser mon savoir-faire. Grâce à Ensemble on décolle, je suis davantage motivé à améliorer mes prestations, mettre en valeur mes réalisations et développer mon activité avec ambition, discipline et confiance.",
    name: "SOUNKERE Moustain",
    image: "/assets/images/testimony/Moustain.jpeg",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="bg-brand-mist section-y">
      
      <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
        
        {/* Title */}
        <h2 className="title-section font-extrabold text-brand-violet mb-12">
          Ils ont décollé avec nous
        </h2>

        {/* Cards */}
        <div className="grid gap-6 md:grid-cols-4 md:gap-8 mb-10">
          
          {testimonials.map((item, index) => (
            <div
              key={index}
              className="
                bg-brand-violet 
                text-white 
                rounded-3xl
                p-6
                shadow-soft
                transition-transform duration-500
                hover:-translate-y-2 hover:shadow-lift
                flex 
                flex-col 
                items-center 
                justify-between
                min-h-[260px]
              "
            >
              {/* Quote */}
              <div className="text-brand-gold text-6xl font-display leading-none mb-2">“</div>

              {/* Text */}
              <p className="text-md mb-6 leading-relaxed">
                {item.text}
              </p>

              {/* Avatar */}
              <div className="flex flex-col items-center">
                <div className="relative w-14 h-14 mb-2">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="rounded-full object-cover"
                  />
                </div>

                <span className="text-brand-gold font-semibold text-sm">
                  {item.name}
                </span>
              </div>
            </div>
          ))}

        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-6 justify-center items-stretch pt-8">
          <div className="flex">
              <BtnCard text="SOUMETTRE MON PROJET"/>
          </div>

          <div className="flex">
              <BtnCard text="DEVENIR INVESTISSEUR PARTENAIRE"/>
          </div>

          <div className="flex">
              <BtnCard text="REJOINDRE LA COMMUNAUTE"/>
          </div>
        </div>
      </div>
    </section>
  );
}