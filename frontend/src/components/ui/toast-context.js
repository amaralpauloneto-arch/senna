import { createContext, useContext } from "react";

// O contexto vive em um arquivo separado para que `Toast.jsx` exporte apenas
// componentes — mantendo o Fast Refresh do React ativo durante o desarrollo.

export const ToastContext = createContext(() => {});

export function useToast() {
  return useContext(ToastContext);
}
