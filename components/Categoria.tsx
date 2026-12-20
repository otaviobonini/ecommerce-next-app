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
      className="group flex flex-col overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/30 hover:shadow-lg"
    >
      <span className="relative block aspect-[4/3] w-full overflow-hidden bg-gray-100">
        <Image
          src={img}
          alt=""
          fill
          sizes="(min-width: 1024px) 200px, (min-width: 640px) 33vw, 50vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </span>

      <span className="flex items-center justify-between gap-2 px-3 py-3 text-sm font-semibold text-gray-900 md:px-4 md:text-base">
        {category}
        <span
          aria-hidden
          className="text-gray-300 transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-brand"
        >
          →
        </span>
      </span>
    </Link>
  );
}
