import Image from "next/image";
import Link from "next/link";

type Props = {
  title: string;
  description: string;
  image: string;
  id?: string;
  createdAt?: string;
};

export default function ProjectCard({
  title,
  description,
  image,
  id,
  createdAt,
}: Props) {
  return (
    <div
      className="
        bg-white 
        rounded-3xl 
        overflow-hidden 
        shadow-soft 
        hover:shadow-lift 
        transition 
        duration-300
        hover:-translate-y-1
      "
    >
      {/* Image */}
      {image && (
        <div className="relative w-full h-48">
          <Image
            src={image}
            alt={title || "image projet"}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover"
          />
        </div>
      )}

      {/* Content */}
      <div className="p-4 sm:p-5">
        {title && (
          <h3 className="text-lg font-semibold text-brand-violet mb-2">
            {title}
          </h3>
        )}

        {description && (
          <p className="text-sm text-gray-600 mb-4 leading-relaxed line-clamp-4">
            {description}
          </p>
        )}

        {createdAt && (
          <p className="text-xs text-gray-400 mb-2">
            {new Date(createdAt).toLocaleDateString()}
          </p>
        )}

        {id && (
          <Link
            href={`/projets/${id}`}
            className="inline-block bg-brand-gold text-brand-violet px-4 py-2 rounded-full text-sm font-semibold hover:bg-brand-gold-light transition cursor-pointer"
          >
            Voir le projet
          </Link>
        )}
      </div>
    </div>
  );
}