import { useCallback, useEffect, useState } from "react";
import type { Product } from "../types/product";

const API_URL = "https://fakestoreapi.com/products";

interface UseProductsResult {
  products: Product[];
  isLoading: boolean;
  error: string | null;
  /** Re-runs the fetch — used by the "Try again" button on the error state. */
  retry: () => void;
}

/**
 * Fetches the full product catalog from the Fake Store API.
 * Exposes loading/error state plus a `retry` function so the UI can
 * recover from a failed request without a full page reload.
 */
export function useProducts(): UseProductsResult {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchProducts() {
      setIsLoading(true);
      setError(null);

      try {
        const response = await fetch(API_URL, { signal: controller.signal });

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }

        const data = (await response.json()) as Product[];
        setProducts(data);
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") {
          return;
        }
        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong while loading products."
        );
      } finally {
        setIsLoading(false);
      }
    }

    fetchProducts();

    return () => controller.abort();
  }, [attempt]);

  const retry = useCallback(() => {
    setAttempt((current) => current + 1);
  }, []);

  return { products, isLoading, error, retry };
}
