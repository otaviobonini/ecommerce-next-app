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
        <span className="text-xs font-medium tracking-[0.2em] uppercase text-muted-foreground">
          Destaques
        </span>

        <h1 className="font-bold text-4xl md:text-5xl tracking-tight">
          Mais Vendidos
        </h1>

        <p className="text-muted-foreground max-w-xl">
          Confira os produtos mais procurados pelos nossos clientes.
        </p>

        <div className="mt-2 h-[3px] w-12 rounded-full bg-primary" />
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
