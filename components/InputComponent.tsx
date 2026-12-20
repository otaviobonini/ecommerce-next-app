"use client";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import { getProducts } from "@/app/services/product.service";
import { useEffect, useState } from "react";
import { Product } from "@/schemas/product";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";

export default function InputComponent() {
  const [products, setProducts] = useState<Product[]>([]);
  const [text, setText] = useState("");
  const [filteredProductsList, setFilteredProductsList] = useState<Product[]>(
    [],
  );

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const value = e.target.value;
    setText(value);

    if (!value.trim()) {
      setFilteredProductsList([]);
      return;
    }

    const filteredProducts = products.filter((product) =>
      product.productName.toLowerCase().includes(value.toLowerCase()),
    );

    setFilteredProductsList(filteredProducts);
  }

  useEffect(() => {
    async function loadProducts() {
      const data = await getProducts(100);
      setProducts(data.products);
    }

    loadProducts();
  }, []);

  return (
    <>
      <div className="relative flex items-center w-full">
        <input
          id="searchbar"
          onChange={(e) => handleChange(e)}
          value={text}
          placeholder="O que está buscando?"
          className="w-full rounded-full border border-transparent bg-white py-2.5 pl-5 pr-14 text-black placeholder:text-gray-500 outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/30"
          aria-label="Buscar produtos"
          autoComplete="off"
          type="text"
        />

        <label
          htmlFor="searchbar"
          className="absolute right-1.5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-brand text-white transition-colors hover:bg-brand-dark"
        >
          <FontAwesomeIcon className="h-4 w-4" icon={faMagnifyingGlass} />
        </label>
      </div>
      <AnimatePresence>
      {filteredProductsList.length !== 0 && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="flex flex-col gap-2 z-40 w-11/12 md:w-3xl lg:w-250 absolute mt-2 bg-white rounded-xl shadow-2xl border border-gray-100 p-2 "
        >
          {filteredProductsList.map((product) => (
            <Link
              onClick={() => {
                setText("");
                setFilteredProductsList([]);
              }}
              href={`/product/${product.productId}`}
              className="group flex items-center gap-4 p-2 rounded-lg transition-colors duration-150 hover:bg-purple-50 cursor-pointer"
              key={product.productId}
            >
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-gray-100">
                <Image
                  fill
                  className="object-cover transition-transform duration-200 group-hover:scale-105"
                  alt={product.productName}
                  src={product.images[0].url}
                />
              </div>
              <h1 className="text-sm font-medium text-gray-900 truncate group-hover:text-purple-700 transition-colors">
                {product.productName}
              </h1>
            </Link>
          ))}
        </motion.div>
      )}
      </AnimatePresence>
    </>
  );
}
