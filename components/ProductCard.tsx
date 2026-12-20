import Image from "next/image";
import { formatPrice } from "@/app/utils/formatPrice";
import Link from "next/link";

interface productsType {
  img: string;
  name: string;
  price: number;
  productId: string;
}

export default function Product({ img, name, price, productId }: productsType) {
  return (
    <Link
      href={`/product/${productId}`}
      id={productId}
      className="group flex w-full flex-col overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-xl"
    >
      <div className="relative aspect-square w-full overflow-hidden bg-gray-100">
        <Image
          src={img}
          fill
          sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw"
          alt={name}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="line-clamp-2 min-h-[2.5rem] text-sm leading-5 text-gray-700 md:text-base md:leading-6 md:min-h-[3rem]">
          {name}
        </h3>
        <p className="mt-auto text-lg font-bold text-gray-950 md:text-xl">
          {formatPrice(price)}
        </p>
        <span className="text-xs font-semibold text-brand opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          Ver produto →
        </span>
      </div>
    </Link>
  );
}
