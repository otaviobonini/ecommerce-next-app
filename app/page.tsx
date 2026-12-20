import Carroussel from "@/components/Carroussel";
import Categoria from "@/components/Categoria";
import Product from "@/components/ProductCard";
import Link from "next/link";
import {
  getProducts,
  getPrimaryImage,
  getCategories,
} from "@/app/services/product.service";
import type { Product as ProductData, Category } from "@/schemas/product";

export default async function HomePage() {
  // fail-soft: API fora durante o build → página builda vazia e o ISR preenche
  let products: ProductData[] = [];
  let categories: Category[] = [];
  try {
    products = (await getProducts(10, 0)).products;
    categories = await getCategories();
  } catch {}
  const featured = products.filter((product) => product.isFeatured === true);
  return (
    <div>
      <Carroussel></Carroussel>

      <section className="mx-auto max-w-7xl px-4 pt-10" aria-labelledby="departamentos">
        <h2 id="departamentos" className="mb-4 text-lg font-bold md:text-2xl">
          Departamentos
        </h2>
        <div className="-mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-2 scrollbar-hide md:gap-8 lg:justify-between">
          {categories.map((category) => (
            <Categoria
              categoryId={category.categoryId}
              key={category.categoryId}
              category={category.name}
              img={category.categoryImage!}
            />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-12" aria-labelledby="mais-vendidos">
        <div className="mb-5 flex items-end justify-between gap-4">
          <h2 id="mais-vendidos" className="text-lg font-bold md:text-2xl">
            Mais vendidos da loja
          </h2>
          <Link
            href="/bestseller"
            className="shrink-0 text-sm font-semibold text-brand transition-colors hover:text-brand-dark md:text-base"
          >
            Ver todos →
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
          {featured.map((product) => (
            <Product
              key={product.productId}
              img={getPrimaryImage(product)}
              name={product.productName}
              price={parseFloat(product.productPrice)}
              productId={String(product.productId)}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
