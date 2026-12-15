import BiblioCard from "./biblioCard";
import { biblioTextData } from "../data/biblio";

type Props = {
    title: string;
    paragraph: React.ReactNode;
};

export default function BiblioText({ title, paragraph }: Props) {
    return (
       <>
          <section className="section-y bg-white">
            <div className="max-w-7xl mx-auto px-4 md:px-8">
                <h2 className="title-section font-extrabold text-brand-violet mb-6 text-center">{title}</h2>
                <div className="space-y-4 text-gray-700 text-sm md:text-base leading-relaxed text-center">
                    {paragraph}
                </div>
            </div>
        </section>
        <section className="bg-brand-mist section-y">
              <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
                {/* Grid */}
                <div className="
                  grid 
                  grid-cols-1 
                  sm:grid-cols-2 
                  gap-10
                ">
                  {biblioTextData.map((bibliotext) => (
                    <BiblioCard key={bibliotext.title} 
                    image={bibliotext.image}
                    title={bibliotext.title}
                    description={bibliotext.description}
                    file={bibliotext.file}
                    lang={bibliotext.lang}
                    />
                  ))}
                </div>
              </div>
            </section>
       </>
    );
}
