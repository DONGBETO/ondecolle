type Props = {
    title: string;
    paragraph: React.ReactNode;
};

export default function Event({ title, paragraph }: Props) {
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
       </>
    );
}
