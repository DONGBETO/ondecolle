type Props = {
  title: string;
  description: string;
};

export default function EngagementSection({
  title,
  description,
}: Props) {
  return (
    <section className="bg-brand-mist section-y -mb-16">
      <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
        
        {/* Titre */}
        <h2 className="title-section 
 
 
 
 
 font-extrabold 
 text-brand-violet 
 mb-6 sm:mb-8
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
        ">
          {/* {marque && (
            <span className="font-semibold text-brand-violet">
               {marque} {" "}
            </span>
          )} */}
          {description}
        </p>

      </div>
    </section>
  );
}