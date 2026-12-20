"use client";

import { useCart } from "@/app/context/CartContext";
import { formatPrice } from "@/app/utils/formatPrice";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMinus, faPlus, faTrashCan } from "@fortawesome/free-solid-svg-icons";

interface productsType {
  img: string;
  name: string;
  price: number;
  productId: number;
  quantity: number;
}

export default function CartProduct({
  img,
  name,
  price,
  productId,
  quantity,
}: productsType) {
  const { updateQuantity, removeItem } = useCart();

  return (
    <li id={productId.toString()} className="flex gap-4 py-4">
      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-gray-50 ring-1 ring-black/5">
        {img && (
          <Image src={img} alt="" fill sizes="80px" className="object-contain p-1.5" />
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-2">
          <p className="line-clamp-2 text-sm font-medium text-gray-900">{name}</p>
          <button
            type="button"
            onClick={() => removeItem(productId)}
            aria-label={`Remover ${name} do carrinho`}
            className="-mr-1 -mt-1 flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-gray-400 transition hover:bg-red-50 hover:text-red-600"
          >
            <FontAwesomeIcon icon={faTrashCan} className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="mt-auto flex items-center justify-between pt-2">
          <div className="flex h-8 items-center rounded-lg border border-gray-200">
            <button
              type="button"
              aria-label="Diminuir quantidade"
              onClick={() => updateQuantity(productId, quantity - 1)}
              className="flex h-full w-8 cursor-pointer items-center justify-center text-gray-600 transition hover:bg-gray-100"
            >
              <FontAwesomeIcon icon={faMinus} className="h-2.5 w-2.5" />
            </button>
            <span className="min-w-6 text-center text-sm font-semibold">
              {quantity}
            </span>
            <button
              type="button"
              aria-label="Aumentar quantidade"
              onClick={() => updateQuantity(productId, quantity + 1)}
              className="flex h-full w-8 cursor-pointer items-center justify-center text-gray-600 transition hover:bg-gray-100"
            >
              <FontAwesomeIcon icon={faPlus} className="h-2.5 w-2.5" />
            </button>
          </div>
          <p className="font-bold">{formatPrice(price)}</p>
        </div>
      </div>
    </li>
  );
}
