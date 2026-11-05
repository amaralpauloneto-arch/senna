import { createContext, useContext, useMemo } from "react";

// O contexto vive em um arquivo separado para que `AppStore.jsx` exporte apenas
// o componente provider — mantendo o Fast Refresh do React ativo no dev server.

export const AppContext = createContext(null);

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp precisa estar dentro de <AppProvider>.");
  }
  return context;
}

export function useAppState() {
  return useApp().state;
}

/**
 * Ações prontas — evita espalhar o formato do payload do reducer pelas telas.
 */
export function useAppActions() {
  const { dispatch } = useApp();

  return useMemo(
    () => ({
      connect: (id) => dispatch({ type: "connection/connect", id }),
      invite: (id) => dispatch({ type: "connection/invite", id }),
      cancelInvite: (id) => dispatch({ type: "connection/cancelInvite", id }),
      acceptInvite: (inviteId) => dispatch({ type: "connection/accept", inviteId }),
      declineInvite: (inviteId) => dispatch({ type: "connection/decline", inviteId }),
      toggleSavedJob: (id) => dispatch({ type: "job/toggleSave", id }),
      applyToJob: (id) => dispatch({ type: "job/apply", id }),
      toggleSavedPost: (id) => dispatch({ type: "post/toggleSave", id }),
      toggleLikedPost: (id) => dispatch({ type: "post/toggleLike", id }),
      publishPost: (post) => dispatch({ type: "post/publish", post }),
      markAllNotificationsRead: () => dispatch({ type: "notification/readAll" }),
      sendMessage: (conversationId, text, time) =>
        dispatch({ type: "conversation/send", conversationId, text, time }),
      markConversationRead: (conversationId) =>
        dispatch({ type: "conversation/read", conversationId }),
      updateUser: (patch) => dispatch({ type: "user/update", patch }),
      updatePreferences: (patch) => dispatch({ type: "preferences/update", patch }),
      resetDemo: () => dispatch({ type: "demo/reset" }),
    }),
    [dispatch],
  );
}

/**
 * Conexões como Set, derivado do estado — evita recriar arrays a cada render.
 */
export function useConnectionIds() {
  const { connections } = useAppState();
  return useMemo(() => new Set(connections), [connections]);
}
