import { Loader2 } from "lucide-react";

interface LoadingSpinnerProps {
  size?: number;
  label?: string;
}

/**
 * Small spinning icon, optionally paired with a label. Used inside
 * buttons (e.g. "Retrying…") and other compact loading states where a
 * full skeleton grid would be overkill.
 */
export function LoadingSpinner({ size = 16, label }: LoadingSpinnerProps) {
  return (
    <span className="inline-flex items-center gap-2">
      <Loader2 size={size} className="animate-spin" aria-hidden="true" />
      {label && <span>{label}</span>}
      <span className="sr-only">Loading…</span>
    </span>
  );
}
