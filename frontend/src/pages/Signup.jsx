import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, BriefcaseBusiness, Eye, EyeOff, Lock, Mail, UserRound } from "lucide-react";
import { AuthLayout } from "../components/layout/AuthLayout";
import { Button } from "../components/ui/Button";
import { useToast } from "../components/ui/toast-context";
import { cn } from "../lib/utils";

const STRENGTH = [
  { label: "Muito fraca", color: "bg-[#b4462f]" },
  { label: "Fraca", color: "bg-[#c08418]" },
  { label: "Boa", color: "bg-brand-500" },
  { label: "Forte", color: "bg-[#3f8f5a]" },
];

export function Signup() {
  const [form, setForm] = useState({ name: "", email: "", password: "", headline: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [terms, setTerms] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const toast = useToast();

  const strength = useMemo(() => {
    const value = form.password;
    let score = 0;
    if (value.length >= 8) score += 1;
    if (/[A-Z]/.test(value)) score += 1;
    if (/\d/.test(value)) score += 1;
    if (/[^A-Za-z0-9]/.test(value)) score += 1;
    return score;
  }, [form.password]);

  const update = (key) => (event) => setForm({ ...form, [key]: event.target.value });

  const submit = (event) => {
    event.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.password) {
      setError("Preencha nome, e-mail e senha para criar sua conta.");
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) {
      setError("Informe um e-mail válido.");
      return;
    }
    if (form.password.length < 8) {
      setError("A senha precisa ter pelo menos 8 caracteres.");
      return;
    }
    if (!terms) {
      setError("É preciso aceitar os termos para continuar.");
      return;
    }
    setError("");
    setLoading(true);
    window.setTimeout(() => {
      toast("Conta criada — bem-vindo à S!");
      navigate("/");
    }, 550);
  };

  return (
    <AuthLayout>
      <p className="text-[10px] font-bold tracking-[0.2em] text-brand-700 uppercase">
        Comece agora
      </p>
      <h1 className="mt-2 font-display text-[2.1rem] leading-tight font-semibold tracking-tight text-ink">
        Crie seu perfil
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        Leva menos de dois minutos. Depois é só contar o que você faz e com quem quer trabalhar.
      </p>

      <form onSubmit={submit} className="mt-7 space-y-4" noValidate>
        <div>
          <label htmlFor="name" className="mb-1.5 block text-xs font-semibold text-ink-soft">
            Nome completo
          </label>
          <div className="relative">
            <UserRound size={16} className="absolute top-1/2 left-3 -translate-y-1/2 text-muted" />
            <input
              id="name"
              value={form.name}
              onChange={update("name")}
              placeholder="Como você quer ser chamado"
              autoComplete="name"
              className="field pl-9"
            />
          </div>
        </div>

        <div>
          <label htmlFor="signup-email" className="mb-1.5 block text-xs font-semibold text-ink-soft">
            E-mail
          </label>
          <div className="relative">
            <Mail size={16} className="absolute top-1/2 left-3 -translate-y-1/2 text-muted" />
            <input
              id="signup-email"
              type="email"
              value={form.email}
              onChange={update("email")}
              placeholder="voce@email.com"
              autoComplete="email"
              className="field pl-9"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="signup-headline"
            className="mb-1.5 flex items-center justify-between text-xs font-semibold text-ink-soft"
          >
            Cargo atual
            <span className="text-[10px] font-medium text-muted">opcional</span>
          </label>
          <div className="relative">
            <BriefcaseBusiness
              size={16}
              className="absolute top-1/2 left-3 -translate-y-1/2 text-muted"
            />
            <input
              id="signup-headline"
              value={form.headline}
              onChange={update("headline")}
              placeholder="Ex.: Product Designer na Nuvem Labs"
              className="field pl-9"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="signup-password"
            className="mb-1.5 block text-xs font-semibold text-ink-soft"
          >
            Senha
          </label>
          <div className="relative">
            <Lock size={16} className="absolute top-1/2 left-3 -translate-y-1/2 text-muted" />
            <input
              id="signup-password"
              type={showPassword ? "text" : "password"}
              value={form.password}
              onChange={update("password")}
              placeholder="Mínimo de 8 caracteres"
              autoComplete="new-password"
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

          {form.password && (
            <div className="mt-2 flex items-center gap-2">
              <div className="flex flex-1 gap-1">
                {[0, 1, 2, 3].map((index) => (
                  <span
                    key={index}
                    className={cn(
                      "h-1 flex-1 rounded-full transition-colors",
                      index < strength ? STRENGTH[strength - 1].color : "bg-line-strong",
                    )}
                  />
                ))}
              </div>
              <span className="w-20 text-right text-[10px] font-semibold text-muted">
                {STRENGTH[Math.max(0, strength - 1)].label}
              </span>
            </div>
          )}
        </div>

        <label className="flex cursor-pointer items-start gap-2.5 text-[11px] leading-relaxed text-muted">
          <input
            type="checkbox"
            checked={terms}
            onChange={(event) => setTerms(event.target.checked)}
            className="mt-0.5 size-4 shrink-0 rounded border-line-strong accent-brand-600"
          />
          Concordo com os{" "}
          <span className="font-semibold text-brand-700">Termos de uso</span> e a{" "}
          <span className="font-semibold text-brand-700">Política de privacidade</span> da S.
        </label>

        {error && (
          <p className="rounded-lg border border-[#e6c6bd] bg-[#fbeeea] px-3 py-2 text-xs font-medium text-[#9a2f1d]">
            {error}
          </p>
        )}

        <Button type="submit" size="lg" full disabled={loading}>
          {loading ? "Criando conta..." : "Criar conta"}
          {!loading && <ArrowRight size={17} />}
        </Button>
      </form>

      <p className="mt-6 text-center text-xs text-muted">
        Já tem uma conta?{" "}
        <Link to="/login" className="font-semibold text-brand-700 hover:underline">
          Entrar
        </Link>
      </p>
    </AuthLayout>
  );
}
