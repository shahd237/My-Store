import { AlertTriangle } from "lucide-react";
import { Button } from "../Button/Button";
import { LoadingSpinner } from "../LoadingSpinner/LoadingSpinner";

interface ErrorMessageProps {
  message: string;
  onRetry: () => void;
  isRetrying: boolean;
}

/**
 * Shown when the product fetch fails. Keeps the rest of the UI (search,
 * tabs) intact so the user understands the page still works — only the
 * data failed to load.
 */
export function ErrorMessage({ message, onRetry, isRetrying }: ErrorMessageProps) {
  return (
    <div className="flex flex-col items-center gap-4 rounded-2xl border border-danger/20 bg-danger/5 px-6 py-16 text-center">
      <AlertTriangle size={32} className="text-danger" aria-hidden="true" />
      <div>
        <p className="font-display text-lg font-medium text-ink">
          Something went wrong
        </p>
        <p className="mt-1 text-sm text-ink-muted">{message}</p>
      </div>
      <Button onClick={onRetry} disabled={isRetrying} variant="primary">
        {isRetrying ? <LoadingSpinner label="Retrying…" /> : "Try again"}
      </Button>
    </div>
  );
}
