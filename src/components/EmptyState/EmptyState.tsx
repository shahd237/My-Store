import { PackageSearch } from "lucide-react";
import { Button } from "../Button/Button";

interface EmptyStateProps {
  onClearFilters: () => void;
}

/**
 * Shown when the search/category combination matches zero products.
 * Offers a one-click way back to the full catalog.
 */
export function EmptyState({ onClearFilters }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-border px-6 py-16 text-center">
      <PackageSearch size={32} className="text-ink-muted" aria-hidden="true" />
      <div>
        <p className="font-display text-lg font-medium text-ink">
          No results found
        </p>
        <p className="mt-1 text-sm text-ink-muted">
          Try a different search term or switch categories.
        </p>
      </div>
      <Button onClick={onClearFilters} variant="outline">
        Clear search &amp; filters
      </Button>
    </div>
  );
}
