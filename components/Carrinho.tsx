"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { formatPrice } from "@/app/utils/formatPrice";
import Button from "@/components/Button";
import { faCartShopping } from "@fortawesome/free-solid-svg-icons";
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
        className="flex items-center gap-3 transition-colors hover:cursor-pointer hover:text-purple-300"
      >
        <div className="relative">
          <FontAwesomeIcon className="h-6 w-6" icon={faCartShopping} />

          <span className="absolute -right-2.5 -top-2.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand px-1 text-xs font-semibold text-white ring-2 ring-black">
            {totalItems}
          </span>
        </div>
        <span className="hidden md:inline">Carrinho</span>
      </button>
      <div
        onClick={closeCart}
        className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 ${
          isOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      />
      <div
        className={`fixed top-0 right-0 transition-transform hover:cursor-default ease-in-out duration-200 overflow-auto z-50 h-full w-80 md:w-96 bg-white text-black shadow-2xl p-6 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <Button
          size="sm"
          className="mb-2"
          onClick={closeCart}
          aria-label="Fechar carrinho"
        >
          Fechar
        </Button>
        {items.length === 0 && (
          <div>
            <h1>Adicione algum item ao carrinho para continuar</h1>
          </div>
        )}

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
        <p className="font-semibold text-2xl mt-8 text-center">
          Total:{" "}
          {formatPrice(totalPrice)}
        </p>
        <Button size="lg" className="w-full my-8" onClick={handleCheckout}>
          Finalizar compra
        </Button>
      </div>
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
