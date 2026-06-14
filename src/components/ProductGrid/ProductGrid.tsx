import type { Product } from "../../types/product";
import { ProductCard } from "../ProductCard/ProductCard";
import { ProductCardSkeleton } from "../ProductCard/ProductCardSkeleton";

const SKELETON_COUNT = 8;

interface ProductGridProps {
  products: Product[];
  isLoading: boolean;
}

/**
 * Responsive grid: 1 column on mobile, 2 on tablet, 3 on small desktops,
 * 4 on large screens. Shows skeleton cards while the initial fetch is
 * still in flight.
 */
export function ProductGrid({ products, isLoading }: ProductGridProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: SKELETON_COUNT }, (_, index) => (
          <ProductCardSkeleton key={index} />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
