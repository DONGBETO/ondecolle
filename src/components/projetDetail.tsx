import Image from "next/image";

type Props = {
  title: string;
  description: string;
  image?: string;
};

export default function ProjetDetail({ title, description, image }: Props) {
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 section-y">

      {image && (
        <div className="relative w-full aspect-[16/9] max-h-[28rem] mb-8">
          <Image
            src={image}
            alt={title}
            fill
            sizes="100vw"
            className="object-cover rounded-3xl shadow-lift"
          />
        </div>
      )}

      <h2 className="title-section font-extrabold text-brand-violet">
        {title}
      </h2>

      <p className="text-brand-ink/80 text-lead mt-4 leading-relaxed whitespace-pre-line">
        {description.trim()}
      </p>

    </div>
  );
}