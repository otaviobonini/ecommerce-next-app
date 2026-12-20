import Product from "@/components/ProductCard";
import { getProducts, getPrimaryImage } from "@/app/services/product.service";
import type { Product as ProductData } from "@/schemas/product";

export default async function MaisVendidosPage() {
  // fail-soft: API fora durante o build → página builda vazia e o ISR preenche
  let products: ProductData[] = [];
  try {
    products = (await getProducts(100)).products;
  } catch {}

  const featuredProducts = products.filter((product) => product.isFeatured);

  return (
    <div>
      <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-8">
        <h1 className="text-3xl font-bold md:text-4xl">
          Mais Vendidos
        </h1>

        <p className="max-w-xl text-gray-600">
          Confira os produtos mais procurados pelos nossos clientes.
        </p>
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-3 px-4 pb-8 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
        {featuredProducts.map((product) => (
          <Product
            key={product.productId}
            img={getPrimaryImage(product)}
            name={product.productName}
            price={parseFloat(product.productPrice)}
            productId={String(product.productId)}
          />
        ))}
      </div>
    </div>
  );
}
