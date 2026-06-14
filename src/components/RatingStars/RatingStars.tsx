import { Star } from "lucide-react";

interface RatingStarsProps {
  rate: number;
  count: number;
}

/**
 * Renders a 5-star rating row plus the review count, e.g. "★★★★☆ (120)".
 * Stars are filled based on a rounded rating value.
 */
export function RatingStars({ rate, count }: RatingStarsProps) {
  const roundedRate = Math.round(rate);

  return (
    <div className="flex items-center gap-1.5 text-xs text-ink-muted">
      <div className="flex items-center" aria-hidden="true">
        {Array.from({ length: 5 }, (_, index) => (
          <Star
            key={index}
            size={14}
            className={
              index < roundedRate
                ? "fill-gold text-gold"
                : "fill-transparent text-border"
            }
          />
        ))}
      </div>
      <span>
        {rate.toFixed(1)} ({count})
      </span>
    </div>
  );
}
