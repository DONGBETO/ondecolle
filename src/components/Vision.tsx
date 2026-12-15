
import Image from "next/image";

type Props = {
  title: string;
  paragraphs: React.ReactNode;
  buttonText?: string;
  image: string;
  title_image?: string;
};

export default function Vision({
  title="",
  paragraphs="",
  buttonText="",
  image,
  title_image="",
}: Props) {
  return (
    <section className="bg-brand-mist section-y">
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid md:grid-cols-2 gap-10 items-center">
        
        {/* Texte */}
        <div>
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

        {/* Image */}
        <div className="relative w-full aspect-[4/3] md:aspect-auto md:h-[420px] overflow-hidden rounded-3xl shadow-lift">
          <Image
            src={image}
            alt={title_image}
            fill
            className="object-cover transition-transform duration-700 hover:scale-105"
          />
        </div>
      </div>
    </section>
  );
}