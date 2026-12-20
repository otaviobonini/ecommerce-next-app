"use client";
import { useCart } from "@/app/context/CartContext";
import Button from "@/components/Button";
import { formatPrice } from "@/app/utils/formatPrice";
import Image from "next/image";
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMinus,
  faPlus,
  faShieldHalved,
  faTruckFast,
} from "@fortawesome/free-solid-svg-icons";

interface ProductDisplayInterface {
  productId: number;
  productName: string;
  productPrice: string;
  productDescription: string | null;
  stock: number;
  isFeatured: boolean;
  categoryId: number;
  images: {
    imageId: number;
    productId: number;
    url: string;
    isPrimary: boolean;
  }[];
}

export default function ProductDisplay({
  productId,
  productName,
  productPrice,
  productDescription = "",
  stock,
  isFeatured,
  images,
}: ProductDisplayInterface) {
  const [counter, setCounter] = useState(1);
  // fotos que não carregaram (link quebrado no cadastro) somem da galeria
  const [failed, setFailed] = useState<number[]>([]);
  const { addItem, openCart } = useCart();

  const primaryImage = images.find((image) => image.isPrimary) ?? images[0];
  const [selectedImage, setSelectedImage] = useState(primaryImage);
  const gallery = images.filter((image) => !failed.includes(image.imageId));
  const inStock = stock > 0;

  function handleAddToCart() {
    addItem({
      productId,
      productName,
      productPrice: Number(productPrice),
      imageUrl: primaryImage?.url ?? "",
      quantity: counter,
    });
    openCart();
  }

  function markFailed(imageId: number) {
    setFailed((prev) => (prev.includes(imageId) ? prev : [...prev, imageId]));
  }

  return (
    <div className="mx-auto grid max-w-6xl gap-8 px-4 py-8 md:grid-cols-2 md:gap-12 md:py-12">
      {/* Fotos */}
      <div className="md:sticky md:top-6 md:self-start">
        {selectedImage && (
          <div className="relative aspect-square w-full overflow-hidden rounded-3xl bg-white shadow-sm">
            <Image
              className="object-contain p-8"
              src={selectedImage.url}
              alt={productName}
              fill
              priority
              sizes="(min-width: 768px) 560px, 100vw"
              onError={() => markFailed(selectedImage.imageId)}
            />
          </div>
        )}
        {gallery.length > 1 && (
          <div className="mt-4 flex gap-3 overflow-x-auto pb-1 scrollbar-hide">
            {gallery.map((image, index) => (
              <button
                key={image.imageId}
                type="button"
                onClick={() => setSelectedImage(image)}
                aria-label={`Ver foto ${index + 1}`}
                aria-pressed={selectedImage?.imageId === image.imageId}
                className={`relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-white transition ${
                  selectedImage?.imageId === image.imageId
                    ? "ring-2 ring-brand"
                    : "ring-1 ring-black/5 hover:ring-black/20"
                }`}
              >
                <Image
                  src={image.url}
                  alt=""
                  fill
                  sizes="80px"
                  className="object-contain p-2"
                  onError={() => markFailed(image.imageId)}
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Informações */}
      <div className="flex flex-col">
        {isFeatured && (
          <span className="mb-3 w-fit rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand">
            Mais vendido
          </span>
        )}
        <h1 className="text-2xl font-bold leading-tight md:text-3xl">
          {productName}
        </h1>

        <p className="mt-4 text-3xl font-bold md:text-4xl">
          {formatPrice(productPrice)}
        </p>

        <p
          className={`mt-2 flex items-center gap-2 text-sm font-medium ${
            inStock ? "text-emerald-700" : "text-red-600"
          }`}
        >
          <span
            className={`h-2 w-2 rounded-full ${inStock ? "bg-emerald-500" : "bg-red-500"}`}
          />
          {inStock
            ? stock <= 5
              ? `Últimas ${stock} unidades`
              : "Em estoque"
            : "Fora de estoque"}
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <div className="flex h-12 items-center justify-between rounded-xl border border-gray-300 bg-white sm:w-36">
            <button
              type="button"
              aria-label="Diminuir quantidade"
              disabled={counter <= 1}
              onClick={() => setCounter((prev) => Math.max(1, prev - 1))}
              className="flex h-full w-12 cursor-pointer items-center justify-center rounded-l-xl text-gray-700 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <FontAwesomeIcon icon={faMinus} className="h-3 w-3" />
            </button>
            <span className="min-w-8 text-center font-semibold" aria-live="polite">
              {counter}
            </span>
            <button
              type="button"
              aria-label="Aumentar quantidade"
              disabled={!inStock || counter >= stock}
              onClick={() => setCounter((prev) => Math.min(stock, prev + 1))}
              className="flex h-full w-12 cursor-pointer items-center justify-center rounded-r-xl text-gray-700 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <FontAwesomeIcon icon={faPlus} className="h-3 w-3" />
            </button>
          </div>
          <Button
            variant="brand"
            size="lg"
            className="h-12 flex-1"
            disabled={!inStock}
            onClick={handleAddToCart}
          >
            {inStock ? "Adicionar ao carrinho" : "Indisponível"}
          </Button>
        </div>

        <ul className="mt-6 grid gap-3 rounded-2xl bg-white p-4 text-sm text-gray-700 sm:grid-cols-2">
          <li className="flex items-center gap-3">
            <FontAwesomeIcon icon={faTruckFast} className="h-4 w-4 text-brand" />
            Frete grátis para todo o Brasil
          </li>
          <li className="flex items-center gap-3">
            <FontAwesomeIcon icon={faShieldHalved} className="h-4 w-4 text-brand" />
            Compra segura
          </li>
        </ul>

        {productDescription && (
          <section className="mt-10">
            <h2 className="mb-3 text-lg font-bold">Descrição</h2>
            <p className="leading-relaxed whitespace-pre-line text-gray-700">
              {productDescription}
            </p>
          </section>
        )}
      </div>
    </div>
  );
}
