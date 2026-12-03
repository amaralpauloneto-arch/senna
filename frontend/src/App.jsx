import { useEffect } from "react";
import { Route, Routes } from "react-router-dom";
import { AppShell } from "./components/layout/AppShell";
import { ToastProvider } from "./components/ui/Toast";
import { AppProvider } from "./store/AppStore";
import { Login } from "./pages/Login";
import { Signup } from "./pages/Signup";
import { Feed } from "./pages/Feed";
import { Profile } from "./pages/Profile";
import { Network } from "./pages/Network";
import { Events } from "./pages/Events";
import { Videos } from "./pages/Videos";
import { Messages } from "./pages/Messages";
import { Saved } from "./pages/Saved";
import { Settings } from "./pages/Settings";
import { About } from "./pages/About";
import { NotFound } from "./pages/NotFound";
import { useAppState } from "./store/app-context";

// Sincroniza o tema (classe .dark no <html>) com a preferência salva.
function ThemeSync() {
  const { preferences } = useAppState();

  useEffect(() => {
    const theme = preferences?.theme ?? "light";
    const html = document.documentElement;

    if (theme === "dark") {
      html.classList.add("dark");
    } else {
      html.classList.remove("dark");
    }

    try {
      window.localStorage.setItem("s:theme", theme);
    } catch {}
  }, [preferences?.theme]);

  return null;
}

export default function App() {
  return (
    <AppProvider>
      <ThemeSync />
      <ToastProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/cadastro" element={<Signup />} />

          <Route element={<AppShell />}>
            <Route path="/" element={<Feed />} />
            <Route path="/perfil" element={<Profile />} />
            <Route path="/perfil/:id" element={<Profile other />} />
            <Route path="/rede" element={<Network />} />
            <Route path="/eventos" element={<Events />} />
            <Route path="/videos" element={<Videos />} />
            <Route path="/mensagens" element={<Messages />} />
            <Route path="/salvos" element={<Saved />} />
            <Route path="/configuracoes" element={<Settings />} />
            <Route path="/sobre" element={<About />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </ToastProvider>
    </AppProvider>
  );
}
