import { useCallback, useMemo, useState } from "react";
import { Check } from "lucide-react";
import { cn } from "../../lib/utils";
import { ToastContext } from "./toast-context";

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const push = useCallback((message) => {
    const id = Math.random().toString(36).slice(2);
    setToasts((current) => [...current, { id, message }]);
    window.setTimeout(() => {
      setToasts((current) => current.filter((toast) => toast.id !== id));
    }, 2800);
  }, []);

  const value = useMemo(() => push, [push]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="pointer-events-none fixed inset-x-0 bottom-24 z-100 flex flex-col items-center gap-2 px-4 md:right-6 md:bottom-6 md:left-auto md:items-end">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={cn(
              "toast-in pointer-events-auto flex items-center gap-2.5 rounded-xl bg-ink px-4 py-3",
              "text-sm font-medium text-cream shadow-pop",
            )}
            role="status"
          >
            <span className="grid size-5 place-items-center rounded-full bg-brand-300 text-brand-900">
              <Check size={13} strokeWidth={3} />
            </span>
            {toast.message}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}
