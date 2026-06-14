import { useEffect, useRef, useState } from "react";

interface CategoryTabsProps {
  categories: string[];
  activeCategory: string;
  onSelect: (category: string) => void;
}

const ALL_CATEGORIES = "all";

function formatCategoryLabel(category: string): string {
  if (category === ALL_CATEGORIES) return "All";
  return category
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

/**
 * Horizontally scrollable text tabs sitting on a baseline rule, with a
 * sliding underline that animates to the active tab. The indicator's
 * position is measured via refs so it stays accurate at any width.
 */
export function CategoryTabs({ categories, activeCategory, onSelect }: CategoryTabsProps) {
  const railRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });

  useEffect(() => {
    const rail = railRef.current;
    const activeTab = tabRefs.current.get(activeCategory);

    if (!rail || !activeTab) return;

    const updateIndicator = () => {
      const railRect = rail.getBoundingClientRect();
      const tabRect = activeTab.getBoundingClientRect();
      setIndicator({
        left: tabRect.left - railRect.left + rail.scrollLeft,
        width: tabRect.width,
      });
    };

    updateIndicator();

    window.addEventListener("resize", updateIndicator);
    return () => window.removeEventListener("resize", updateIndicator);
  }, [activeCategory, categories]);

  return (
    <div
      ref={railRef}
      role="tablist"
      aria-label="Filter products by category"
      className="scrollbar-hide relative flex gap-6 overflow-x-auto border-b border-border"
    >
      {categories.map((category) => {
        const isActive = category === activeCategory;
        return (
          <button
            key={category}
            ref={(el) => {
              if (el) tabRefs.current.set(category, el);
              else tabRefs.current.delete(category);
            }}
            role="tab"
            type="button"
            aria-selected={isActive}
            onClick={() => onSelect(category)}
            className={`shrink-0 whitespace-nowrap pb-3 text-sm font-medium transition-colors duration-150 cursor-pointer ${
              isActive ? "text-ink" : "text-ink-muted hover:text-ink"
            }`}
          >
            {formatCategoryLabel(category)}
          </button>
        );
      })}
      <span
        aria-hidden="true"
        className="absolute bottom-0 h-0.5 rounded-full bg-accent transition-all duration-300 ease-out"
        style={{ left: indicator.left, width: indicator.width }}
      />
    </div>
  );
}
