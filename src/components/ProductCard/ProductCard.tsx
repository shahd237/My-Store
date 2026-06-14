import { memo } from "react";
import type { Product } from "../../types/product";
import { RatingStars } from "../RatingStars/RatingStars";

interface ProductCardProps {
  product: Product;
}

function ProductCardComponent({ product }: ProductCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-shadow duration-200 hover:shadow-lg hover:shadow-black/5">
      <div className="relative flex aspect-square items-center justify-center bg-paper p-6">
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
        />
        <span className="absolute right-3 top-3 rounded-full bg-accent px-3 py-1 font-display text-sm font-semibold text-white shadow-sm">
          ${product.price.toFixed(2)}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <p className="text-xs font-medium uppercase tracking-wide text-accent">
          {product.category}
        </p>
        <h3 className="line-clamp-2 font-display text-base font-medium leading-snug text-ink">
          {product.title}
        </h3>
        <div className="mt-auto pt-2">
          <RatingStars rate={product.rating.rate} count={product.rating.count} />
        </div>
      </div>
    </article>
  );
}

/**
 * Memoized so cards only re-render when their own `product` data changes —
 * keeps the grid cheap when parent state (search text, category) updates.
 */
export const ProductCard = memo(ProductCardComponent);
