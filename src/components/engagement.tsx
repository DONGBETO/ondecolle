type Props = {
  title: string;
  description: string;
  highlight?: string;
};

export default function EngagementSection({
  title,
  description,
  highlight,
}: Props) {
  return (
    <section className="bg-brand-mist section-y">
      <div className="max-w-7xl mx-auto px-4 md:px-8 ">
        
        {/* Titre */}
        <h2 className="title-section 
          font-extrabold 
         text-brand-violet 
          mb-6 sm:mb-8
          text-center
          ">
          {title}
        </h2>

        {/* Texte */}
        <p className="
          mx-auto 
          text-sm 
          sm:text-base 
          md:text-lg 
          text-gray-700 
          leading-relaxed
          text-left md:text-justify hyphens-auto
        ">
          {highlight && (
            <span className="font-semibold text-brand-violet">
              « {highlight} »{" "}
            </span>
          )}
          {description}
        </p>

      </div>
    </section>
  );
}