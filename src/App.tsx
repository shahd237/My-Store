import { useCallback, useMemo, useState } from "react";
import { Header } from "./components/Header/Header";
import { CategoryTabs } from "./components/CategoryTabs/CategoryTabs";
import { ProductGrid } from "./components/ProductGrid/ProductGrid";
import { EmptyState } from "./components/EmptyState/EmptyState";
import { ErrorMessage } from "./components/ErrorMessage/ErrorMessage";
import { useProducts } from "./hooks/useProducts";
import { useDebounce } from "./hooks/useDebounce";

const ALL_CATEGORIES = "all";

function App() {
  const { products, isLoading, error, retry } = useProducts();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState(ALL_CATEGORIES);

  // Debounce the search term so filtering doesn't re-run on every
  // keystroke — only once the user pauses typing.
  const debouncedQuery = useDebounce(searchQuery, 300);

  // Derive the category list from the fetched products instead of a
  // second request. Recomputes only when `products` changes.
  const categories = useMemo(() => {
    const unique = new Set(products.map((product) => product.category));
    return [ALL_CATEGORIES, ...unique];
  }, [products]);

  // The expensive filter pass only re-runs when the underlying data,
  // the debounced search term, or the active category change — not on
  // every render of App (e.g. while the user is still typing).
  const filteredProducts = useMemo(() => {
    const normalizedQuery = debouncedQuery.trim().toLowerCase();

    return products.filter((product) => {
      const matchesCategory =
        activeCategory === ALL_CATEGORIES || product.category === activeCategory;
      const matchesSearch = product.title.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesSearch;
    });
  }, [products, debouncedQuery, activeCategory]);

  const handleClearFilters = useCallback(() => {
    setSearchQuery("");
    setActiveCategory(ALL_CATEGORIES);
  }, []);

  const hasResults = filteredProducts.length > 0;

  return (
    <div className="min-h-screen bg-paper">
      <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        {!error && (
          <div className="mb-6">
            <CategoryTabs
              categories={categories}
              activeCategory={activeCategory}
              onSelect={setActiveCategory}
            />
          </div>
        )}

        {error ? (
          <ErrorMessage message={error} onRetry={retry} isRetrying={isLoading} />
        ) : isLoading ? (
          <ProductGrid products={[]} isLoading />
        ) : hasResults ? (
          <ProductGrid products={filteredProducts} isLoading={false} />
        ) : (
          <EmptyState onClearFilters={handleClearFilters} />
        )}
      </main>

      <footer className="mx-auto max-w-6xl px-4 py-8 text-center text-xs text-ink-muted sm:px-6">
        Product data from the{" "}
        <a
          href="https://fakestoreapi.com/"
          target="_blank"
          rel="noreferrer"
          className="underline hover:text-accent"
        >
          Fake Store API
        </a>
        .
      </footer>
    </div>
  );
}

export default App;
