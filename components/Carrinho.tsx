"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { formatPrice } from "@/app/utils/formatPrice";
import Button from "@/components/Button";
import { faCartShopping, faXmark, faTruckFast } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import { useCart } from "@/app/context/CartContext";
import CartProduct from "./CartProduct";
import { useAuth } from "@/app/context/AuthContext";
import { useState } from "react";
import AuthModal from "./auth/AuthModal";
import {  useRouter } from "next/navigation";

export default function Carrinho() {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const {
    items,
    totalItems,
    totalPrice,
    isOpen,
    finishCart,
    openCart,
    closeCart,
  } = useCart();
  const { token } = useAuth();
  const router = useRouter();
  async function handleCheckout() {
    if (!token) {
      setShowAuthModal(true);
      return;
    }
    await finishCart(token);
    router.push("/checkout");
  }
  return (
    <>
      <button
        onClick={openCart}
        aria-label={`Abrir carrinho, ${totalItems} ${totalItems === 1 ? "item" : "itens"}`}
        className="flex items-center gap-2 transition-colors hover:cursor-pointer hover:text-purple-300"
      >
        <span className="relative inline-flex">
          <FontAwesomeIcon className="h-5 w-5" icon={faCartShopping} />
          {totalItems > 0 && (
            <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-brand px-1 text-[10px] leading-none font-semibold text-white">
              {totalItems > 99 ? "99+" : totalItems}
            </span>
          )}
        </span>
        <span className="hidden md:inline">Carrinho</span>
      </button>
      <div
        onClick={closeCart}
        className={`fixed inset-0 z-40 bg-black/50 backdrop-blur-[2px] transition-opacity duration-300 ${
          isOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      />
      <aside
        aria-label="Carrinho"
        aria-hidden={!isOpen}
        className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-white text-black shadow-2xl transition-transform duration-300 ease-out hover:cursor-default ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <header className="flex items-center justify-between border-b border-gray-100 px-6 py-5">
          <h2 className="text-lg font-bold">
            Seu carrinho
            {totalItems > 0 && (
              <span className="ml-2 text-sm font-normal text-gray-500">
                ({totalItems} {totalItems === 1 ? "item" : "itens"})
              </span>
            )}
          </h2>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Fechar carrinho"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-gray-500 transition hover:bg-gray-100 hover:text-black"
          >
            <FontAwesomeIcon icon={faXmark} className="h-4 w-4" />
          </button>
        </header>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-soft text-brand">
              <FontAwesomeIcon icon={faCartShopping} className="h-6 w-6" />
            </span>
            <div>
              <p className="font-semibold">Seu carrinho está vazio</p>
              <p className="mt-1 text-sm text-gray-500">
                Adicione produtos para continuar.
              </p>
            </div>
            <Link
              href="/catalogo"
              onClick={closeCart}
              className="rounded-xl bg-brand px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-dark"
            >
              Ver catálogo
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-gray-100 overflow-y-auto px-6">
              {items.map((item) => (
                <CartProduct
                  quantity={item.quantity}
                  key={item.productId}
                  productId={item.productId}
                  img={item.imageUrl}
                  name={item.productName}
                  price={item.productPrice * item.quantity}
                />
              ))}
            </ul>

            <footer className="border-t border-gray-100 bg-gray-50 px-6 py-5">
              <div className="flex items-center justify-between text-sm text-gray-600">
                <span>Frete</span>
                <span className="flex items-center gap-2 font-medium text-emerald-700">
                  <FontAwesomeIcon icon={faTruckFast} className="h-3.5 w-3.5" />
                  Grátis
                </span>
              </div>
              <div className="mt-2 flex items-center justify-between">
                <span className="font-semibold">Total</span>
                <span className="text-xl font-bold">{formatPrice(totalPrice)}</span>
              </div>
              <Button
                variant="brand"
                size="lg"
                className="mt-4 w-full"
                onClick={handleCheckout}
              >
                Finalizar compra
              </Button>
              <button
                type="button"
                onClick={closeCart}
                className="mt-2 w-full cursor-pointer py-2 text-sm font-medium text-gray-600 transition-colors hover:text-black"
              >
                Continuar comprando
              </button>
            </footer>
          </>
        )}
      </aside>
      <AuthModal
        onSuccess={async () => {
          setShowAuthModal(false);
          await finishCart(token!);
          router.push("/checkout");
        }}
        isOpen={showAuthModal}
        onClose={() => {
          setShowAuthModal(false);
        }}
      ></AuthModal>
    </>
  );
}
