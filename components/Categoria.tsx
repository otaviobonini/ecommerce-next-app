import Image from "next/image";
import Link from "next/link";

interface CategoriaProps {
  img: string;
  category: string;
  categoryId: number;
}

export default function Categoria({
  img,
  categoryId,
  category,
}: CategoriaProps) {
  return (
    <Link
      href={`/category/${categoryId}?categoryName=${category}`}
      className="group flex shrink-0 snap-start flex-col items-center gap-3 rounded-2xl p-2 transition-transform duration-300 hover:-translate-y-1"
    >
      <span className="relative block h-24 w-24 overflow-hidden rounded-full bg-white ring-2 ring-white shadow-sm transition duration-300 group-hover:shadow-lg group-hover:ring-brand sm:h-28 sm:w-28 md:h-36 md:w-36">
        <Image
          src={img}
          alt=""
          fill
          sizes="(min-width: 768px) 144px, 112px"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </span>

      <span className="text-center text-sm font-medium text-gray-800 transition-colors group-hover:text-brand md:text-base">
        {category}
      </span>
    </Link>
  );
}
