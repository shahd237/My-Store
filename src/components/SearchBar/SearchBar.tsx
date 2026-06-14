import { Search, X } from "lucide-react";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

/**
 * Controlled search input. Filtering itself happens in the parent
 * (debounced), this component only owns the input UI.
 */
export function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="relative w-full">
      <Search
        size={18}
        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-muted"
        aria-hidden="true"
      />
      <input
        type="text"
        inputMode="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search products by name…"
        aria-label="Search products by name"
        className="w-full rounded-full border border-border bg-surface py-3 pl-11 pr-11 text-sm text-ink placeholder:text-ink-muted shadow-sm transition-colors focus:border-accent"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search"
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-ink-muted transition-colors hover:bg-black/5 hover:text-ink cursor-pointer"
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
}
