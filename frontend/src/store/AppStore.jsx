import { useEffect, useMemo, useReducer } from "react";
import { AppContext } from "./app-context";
import {
  conversations as seedConversations,
  currentUser,
  events as seedEvents,
  notifications as seedNotifications,
  people as seedPeople,
  pendingInvites as seedInvites,
  posts as seedPosts,
  trends as seedTrends,
  videos as seedVideos,
} from "../data/mock";

// O store é a única fonte de verdade da aplicação. Ele nasce a partir de
// `data/mock.js` e guarda as interações do usuário (conexões, itens salvos,
// publicações, mensagens) em localStorage, para que o protótipo se comporte
// como um produto de verdade entre uma navegação e outra.
//
// Quando o back-end existir, basta trocar os dados de `data/mock.js` por
// chamadas de API mantendo o mesmo formato — o restante do app não muda.

const STORAGE_KEY = "s:app-state:v2";

const buildSeed = () => ({
  user: { ...currentUser },
  people: seedPeople.map((person) => ({ ...person })),
  posts: seedPosts.map((post) => ({ ...post })),
  events: seedEvents.map((event) => ({ ...event })),
  conversations: seedConversations.map((conversation) => ({
    ...conversation,
    messages: [...conversation.messages],
  })),
  notifications: seedNotifications.map((item) => ({ ...item })),
  invites: seedInvites.map((invite) => ({ ...invite })),
  trends: seedTrends.map((trend) => ({ ...trend })),
  videos: seedVideos.map((video) => ({ ...video })),
  connections: seedPeople.filter((person) => person.connected).map((person) => person.id),
  sentInvites: [],
  savedEvents: seedEvents.filter((event) => event.saved).map((event) => event.id),
  rsvpedEvents: [],
  savedPosts: ["post-1", "post-2"],
  savedVideos: ["video-musica-lua"],
  likedVideos: [],
  likedPosts: seedPosts.filter((post) => post.liked).map((post) => post.id),
  preferences: {
    profileVisibility: "public",
    jobAlerts: true,
    weeklyDigest: true,
    newPostAlerts: false,
    language: "pt-BR",
    theme: "light",
  },
});

const toggleIn = (list, id) =>
  list.includes(id) ? list.filter((item) => item !== id) : [...list, id];

function reducer(state, action) {
  switch (action.type) {
    case "connection/connect": {
      if (state.connections.includes(action.id)) {
        return {
          ...state,
          connections: state.connections.filter((id) => id !== action.id),
        };
      }
      return {
        ...state,
        connections: [...state.connections, action.id],
        sentInvites: state.sentInvites.filter((id) => id !== action.id),
      };
    }

    case "connection/invite": {
      if (state.sentInvites.includes(action.id)) return state;
      return { ...state, sentInvites: [...state.sentInvites, action.id] };
    }

    case "connection/cancelInvite": {
      return { ...state, sentInvites: state.sentInvites.filter((id) => id !== action.id) };
    }

    case "connection/accept": {
      const invite = state.invites.find((item) => item.id === action.inviteId);
      if (!invite) return state;
      return {
        ...state,
        invites: state.invites.filter((item) => item.id !== action.inviteId),
        connections: state.connections.includes(invite.personId)
          ? state.connections
          : [...state.connections, invite.personId],
      };
    }

    case "connection/decline": {
      return { ...state, invites: state.invites.filter((item) => item.id !== action.inviteId) };
    }

    case "event/toggleSave": {
      return { ...state, savedEvents: toggleIn(state.savedEvents, action.id) };
    }

    case "event/rsvp": {
      if (state.rsvpedEvents.includes(action.id)) return state;
      return { ...state, rsvpedEvents: [...state.rsvpedEvents, action.id] };
    }

    case "video/toggleSave": {
      return { ...state, savedVideos: toggleIn(state.savedVideos, action.id) };
    }

    case "video/toggleLike": {
      return { ...state, likedVideos: toggleIn(state.likedVideos, action.id) };
    }

    case "post/toggleSave": {
      return { ...state, savedPosts: toggleIn(state.savedPosts, action.id) };
    }

    case "post/toggleLike": {
      const likedPosts = toggleIn(state.likedPosts, action.id);
      const delta = likedPosts.includes(action.id) ? 1 : -1;
      return {
        ...state,
        likedPosts,
        posts: state.posts.map((post) =>
          post.id === action.id ? { ...post, likes: Math.max(0, post.likes + delta) } : post,
        ),
      };
    }

    case "post/publish": {
      return { ...state, posts: [action.post, ...state.posts] };
    }

    case "notification/readAll": {
      return {
        ...state,
        notifications: state.notifications.map((item) => ({ ...item, unread: false })),
      };
    }

    case "conversation/send": {
      return {
        ...state,
        conversations: state.conversations.map((conversation) =>
          conversation.id === action.conversationId
            ? {
                ...conversation,
                preview: action.text,
                time: action.time,
                messages: [
                  ...conversation.messages,
                  { from: "me", text: action.text, time: action.time },
                ],
              }
            : conversation,
        ),
      };
    }

    case "conversation/read": {
      return {
        ...state,
        conversations: state.conversations.map((conversation) =>
          conversation.id === action.conversationId ? { ...conversation, unread: 0 } : conversation,
        ),
      };
    }

    case "user/update": {
      return { ...state, user: { ...state.user, ...action.patch } };
    }

    case "preferences/update": {
      return { ...state, preferences: { ...state.preferences, ...action.patch } };
    }

    case "demo/reset": {
      return buildSeed();
    }

    default:
      return state;
  }
}

function createInitialState() {
  const seed = buildSeed();

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return seed;
    const saved = JSON.parse(raw);
    return {
      ...seed,
      ...saved,
      preferences: { ...seed.preferences, ...(saved.preferences ?? {}) },
    };
  } catch {
    // Storage bloqueado (modo privado) ou JSON inválido — seguimos com o seed.
    return seed;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, createInitialState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Cota excedida ou storage indisponível — o app segue funcionando em memória.
    }
  }, [state]);

  const value = useMemo(() => ({ state, dispatch }), [state]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
