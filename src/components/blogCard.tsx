import Image from "next/image";
import Link from "next/link";
import { MoveRight } from 'lucide-react';

type Props = {
  slug: string;
  image: string;
  title: string;
  description: string;
  category?: string;
  date?: string;
};

export default function BlogCard({
  slug,
  image,
  title,
  description,
  category,
}: Props) {
  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-soft hover:shadow-lift hover:-translate-y-1 transition-all duration-500 flex flex-col h-full">

      {/* IMAGE ZOOM */}
      <div className="relative overflow-hidden h-52">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transform hover:scale-110 transition duration-500"
        />
      </div>

      {/* CONTENT */}
      <div className="p-5 flex flex-col flex-1">

        {category && (
          <span className="text-xs font-semibold text-brand-royal uppercase">
            {category}
          </span>
        )}
        <Link href={`/actualites/blog/${slug}`}>
          <h3 className="text-lg font-semibold text-brand-violet mt-2 line-clamp-2 hover:text-brand-royal hover:cursor-pointer">
            {title}
          </h3>
        </Link>

        <p className="text-sm text-gray-600 mt-2 flex-1 line-clamp-3">
          {description}
        </p>

        {/* <p className="text-xs text-gray-400 mt-4">{date}</p> */}

        {/* FOOTER */}
        <div className="mt-4 flex items-center justify-start space-x-2">

          <Link
            href={`/actualites/blog/${slug}`}
            className="text-sm font-semibold text-brand-royal py-2 cursor-pointer hover:text-brand-violet"
          >
            Lire plus
          </Link>
            <MoveRight className="text-brand-royal w-4 mt-0.5"/>
        </div>

      </div>
    </div>
  );
}