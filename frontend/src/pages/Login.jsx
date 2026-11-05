import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Eye, EyeOff, Lock, Mail } from "lucide-react";
import { AuthLayout } from "../components/layout/AuthLayout";
import { Button } from "../components/ui/Button";
import { useToast } from "../components/ui/toast-context";

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.4a5.5 5.5 0 0 1-2.4 3.6v3h3.9c2.3-2.1 3.6-5.2 3.6-8.8Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.2 0 5.9-1.1 7.9-2.9l-3.9-3c-1.1.7-2.4 1.2-4 1.2-3.1 0-5.7-2.1-6.6-4.9H1.4v3.1A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.4 14.4a7.2 7.2 0 0 1 0-4.6V6.7H1.4a12 12 0 0 0 0 10.6l4-2.9Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.8c1.8 0 3.4.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.4 6.7l4 3.1C6.3 6.9 8.9 4.8 12 4.8Z"
      />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="#0a66c2" aria-hidden="true">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05a3.74 3.74 0 0 1 3.37-1.85c3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.55V9h3.57v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

export function Login() {
  const [email, setEmail] = useState("marina.alves@email.com");
  const [password, setPassword] = useState("demo1234");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const toast = useToast();

  const submit = (event) => {
    event.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError("Preencha e-mail e senha para continuar.");
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setError("Informe um e-mail válido.");
      return;
    }
    setError("");
    setLoading(true);
    window.setTimeout(() => {
      toast(`Bem-vinda de volta, Marina`);
      navigate("/");
    }, 500);
  };

  const social = (provider) => {
    toast(`Login com ${provider} disponível após a integração com o back-end`);
  };

  return (
    <AuthLayout>
      <p className="text-[10px] font-bold tracking-[0.2em] text-brand-700 uppercase">
        Bem-vinda de volta
      </p>
      <h1 className="mt-2 font-display text-[2.1rem] leading-tight font-semibold tracking-tight text-ink">
        Entre na sua conta
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        Retome suas conversas, acompanhe sua rede e veja o que está acontecendo no seu setor.
      </p>

      <form onSubmit={submit} className="mt-7 space-y-4" noValidate>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-xs font-semibold text-ink-soft">
            E-mail
          </label>
          <div className="relative">
            <Mail size={16} className="absolute top-1/2 left-3 -translate-y-1/2 text-muted" />
            <input
              id="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="voce@email.com"
              className="field pl-9"
            />
          </div>
        </div>

        <div>
          <label htmlFor="password" className="mb-1.5 block text-xs font-semibold text-ink-soft">
            Senha
          </label>
          <div className="relative">
            <Lock size={16} className="absolute top-1/2 left-3 -translate-y-1/2 text-muted" />
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Sua senha"
              className="field pr-10 pl-9"
            />
            <button
              type="button"
              onClick={() => setShowPassword((value) => !value)}
              className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer rounded-md p-1 text-muted transition hover:text-brand-700"
              aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 pt-0.5">
          <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-ink-soft">
            <input
              type="checkbox"
              checked={remember}
              onChange={(event) => setRemember(event.target.checked)}
              className="size-4 rounded border-line-strong accent-brand-600"
            />
            Manter conectado
          </label>
          <button
            type="button"
            onClick={() => toast("Enviamos um link de redefinição para seu e-mail")}
            className="cursor-pointer text-xs font-semibold text-brand-700 hover:underline"
          >
            Esqueci minha senha
          </button>
        </div>

        {error && (
          <p className="rounded-lg border border-[#e6c6bd] bg-[#fbeeea] px-3 py-2 text-xs font-medium text-[#9a2f1d]">
            {error}
          </p>
        )}

        <Button type="submit" size="lg" full disabled={loading}>
          {loading ? "Entrando..." : "Entrar"}
          {!loading && <ArrowRight size={17} />}
        </Button>
      </form>

      <div className="my-6 flex items-center gap-3">
        <span className="h-px flex-1 bg-line" />
        <span className="text-[10px] font-bold tracking-[0.14em] text-muted uppercase">
          ou continue com
        </span>
        <span className="h-px flex-1 bg-line" />
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <Button variant="secondary" size="md" onClick={() => social("Google")}>
          <GoogleIcon /> Google
        </Button>
        <Button variant="secondary" size="md" onClick={() => social("LinkedIn")}>
          <LinkedInIcon /> LinkedIn
        </Button>
      </div>

      <div className="mt-6 rounded-xl border border-brand-200/60 bg-brand-50/70 px-3.5 py-3">
        <p className="text-[11px] leading-relaxed text-brand-800">
          <strong className="font-semibold">Ambiente de demonstração.</strong> Os campos já estão
          preenchidos — clique em <span className="font-semibold">Entrar</span> para explorar o
          front-end com dados fictícios.
        </p>
      </div>

      <p className="mt-6 text-center text-xs text-muted">
        Novo por aqui?{" "}
        <Link to="/cadastro" className="font-semibold text-brand-700 hover:underline">
          Crie sua conta
        </Link>
      </p>
    </AuthLayout>
  );
}
