import Image from "next/image";
import {BtnCard} from "./btnCard";

type Props = {
  title: string;
  paragraphs: React.ReactNode;
  buttonText?: string;
  image: string;
  title_image?: string;
};

export default function About({
  title = "",
  paragraphs,
  buttonText,
  image,
  title_image = "",
}: Props) {
  return (
    <section className="bg-brand-mist section-y">
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row items-center gap-10">
        {/* Image */}
        <div className="relative w-full md:w-[30%] aspect-[4/5] md:aspect-auto md:h-[500px] max-w-sm mx-auto md:max-w-none overflow-hidden rounded-3xl shadow-lift">
          <Image
            src={image}
            alt={title_image || title}
            fill
            className="object-cover"
          />
        </div>
        
        {/* Texte */}
        <div className="w-full md:w-[70%]">
          <h2 className="title-section font-extrabold text-brand-violet mb-6">
            {title}
          </h2>

          <div className="space-y-4 text-gray-700 text-sm md:text-base leading-relaxed text-left md:text-justify hyphens-auto">
            {paragraphs}
          </div>

          {buttonText && (
            <button className="mt-6 bg-brand-gold text-brand-violet px-6 py-3 rounded-full font-semibold hover:bg-brand-gold-light transition">
              {buttonText}
            </button>
          )}
        </div>
      </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-6 justify-center px-4 mt-12">       
            <BtnCard text="SOUMETTRE MON PROJET"/>
            <BtnCard text="DEVENIR INVESTISSEUR PARTENAIRE"/>
            <BtnCard text="REJOINDRE LA COMMUNAUTE"/>
        </div>
        
    </section>
  );
}