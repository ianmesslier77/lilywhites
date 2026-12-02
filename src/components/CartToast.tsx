import { Check, X } from 'lucide-react';

interface CartToastProps {
  message: string | null;
  cartCount: number;
  onViewCart: () => void;
  onDismiss: () => void;
}

export function CartToast({
  message,
  cartCount,
  onViewCart,
  onDismiss,
}: CartToastProps) {
  if (!message) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-40 max-w-sm w-[calc(100vw-2.5rem)] sm:w-auto"
    >
      <div className="bg-[#16386B] text-white rounded-xl px-4 py-3 shadow-xl border border-white/12 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="w-6 h-6 rounded-md bg-white/14 flex items-center justify-center shrink-0">
            <Check className="w-3.5 h-3.5 text-white" aria-hidden="true" />
          </span>
          <p className="text-sm font-medium truncate">{message}</p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onViewCart}
            className="px-3 py-1.5 rounded-md bg-white text-[#16386B] text-xs font-semibold hover:bg-[#F7F4EC] transition-colors whitespace-nowrap cursor-pointer tabular-nums"
          >
            View Cart ({cartCount})
          </button>
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Dismiss notification"
            className="w-7 h-7 rounded-md flex items-center justify-center text-white/75 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
