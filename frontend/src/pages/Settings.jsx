import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Bell,
  Eye,
  KeyRound,
  LogOut,
  Moon,
  RotateCcw,
  Save,
  ShieldCheck,
  Sun,
  UserRound,
} from "lucide-react";
import { Avatar } from "../components/ui/Avatar";
import { Button } from "../components/ui/Button";
import { Segmented } from "../components/ui/Segmented";
import { Switch } from "../components/ui/Switch";
import { SiteFooter } from "../components/layout/SiteFooter";
import { useToast } from "../components/ui/toast-context";
import { useAppActions, useAppState } from "../store/app-context";

const TABS = [
  { value: "perfil", label: "Perfil" },
  { value: "preferences", label: "Preferências" },
  { value: "conta", label: "Conta" },
];

const VISIBILITY = [
  { value: "public", label: "Público — qualquer pessoa pode ver" },
  { value: "connections", label: "Apenas conexões" },
  { value: "private", label: "Privado — só você" },
];

export function Settings() {
  const { user, preferences } = useAppState();
  const { updateUser, updatePreferences, resetDemo, toggleTheme } = useAppActions();
  const [tab, setTab] = useState("perfil");
  const [draft, setDraft] = useState(user);
  const [syncedUser, setSyncedUser] = useState(user);
  const toast = useToast();

  // Se o perfil mudar por outro caminho (ex.: restaurar demonstração),
  // o formulário é reajustado durante o render — sem efeito colateral.
  if (user !== syncedUser) {
    setSyncedUser(user);
    setDraft(user);
  }

  const update = (key) => (event) => setDraft((current) => ({ ...current, [key]: event.target.value }));

  const saveProfile = (event) => {
    event.preventDefault();
    updateUser({
      name: draft.name.trim() || user.name,
      headline: draft.headline.trim(),
      location: draft.location.trim(),
      email: draft.email.trim(),
      website: draft.website.trim(),
      about: draft.about,
      openToWork: draft.openToWork,
    });
    toast("Perfil atualizado com sucesso");
  };

  const restoreDemo = () => {
    resetDemo();
    toast("Dados de demonstração restaurados");
  };

  return (
    <div className="mx-auto max-w-[860px] space-y-4">
      <header>
        <p className="flex items-center gap-1.5 text-[10px] font-bold tracking-[0.16em] text-brand-700 uppercase">
          <UserRound size={12} /> Sua conta
        </p>
        <h1 className="mt-1.5 font-display text-[1.8rem] leading-tight font-semibold tracking-tight text-ink">
          Configurações
        </h1>
        <p className="mt-1 text-sm text-muted">
          Ajuste o que aparece no seu perfil de músico e como a rede conversa com você.
        </p>
      </header>

      <Segmented options={TABS} value={tab} onChange={setTab} />

      {tab === "perfil" && (
        <form onSubmit={saveProfile} className="card space-y-5 p-5 sm:p-6">
          <div className="flex items-center gap-4 border-b border-line/70 pb-5">
            <Avatar name={draft.name || user.name} seed={user.avatarSeed} size={72} />
            <div>
              <p className="font-display text-lg font-semibold tracking-tight text-ink">
                {draft.name || user.name}
              </p>
              <p className="mt-0.5 text-xs text-muted">
                A capa e a foto geradas são ilustrativas neste protótipo.
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Nome completo" id="settings-name">
              <input
                id="settings-name"
                value={draft.name}
                onChange={update("name")}
                className="field"
                placeholder="Como você quer ser chamado"
              />
            </Field>

            <Field label="Gênero / Atuação" id="settings-headline">
              <input
                id="settings-headline"
                value={draft.headline}
                onChange={update("headline")}
                className="field"
                placeholder="Ex.: Cantor e Compositor · MPB e Samba"
              />
            </Field>

            <Field label="Localização" id="settings-location">
              <input
                id="settings-location"
                value={draft.location}
                onChange={update("location")}
                className="field"
                placeholder="Cidade, estado"
              />
            </Field>

            <Field label="E-mail" id="settings-email">
              <input
                id="settings-email"
                type="email"
                value={draft.email}
                onChange={update("email")}
                className="field"
                placeholder="voce@email.com"
              />
            </Field>

            <Field label="Site" id="settings-website">
              <input
                id="settings-website"
                value={draft.website}
                onChange={update("website")}
                className="field"
                placeholder="seusite.com.br"
              />
            </Field>
          </div>

          <Field label="Sobre" id="settings-about">
            <textarea
              id="settings-about"
              rows={5}
              value={draft.about}
              onChange={update("about")}
              className="field resize-y leading-relaxed"
              placeholder="Conte sua história, o que você faz e o que busca."
            />
          </Field>

          <div className="border-t border-line/70 pt-2">
            <Switch
              checked={Boolean(draft.openToWork)}
              onChange={(value) => setDraft((current) => ({ ...current, openToWork: value }))}
              label="Disponível para shows e aulas"
              description="Exibe o selo no seu perfil e em resultados de busca de músicos."
            />
          </div>

          <div className="flex justify-end gap-2 border-t border-line/70 pt-4">
            <Button
              type="button"
              variant="secondary"
              size="md"
              onClick={() => setDraft(user)}
            >
              Descartar
            </Button>
            <Button type="submit" size="md">
              <Save size={15} /> Salvar alterações
            </Button>
          </div>
        </form>
      )}

      {tab === "preferences" && (
        <section className="card p-5 sm:p-6">
          <header className="flex items-center gap-2 border-b border-line/70 pb-4">
            <Bell size={16} className="text-brand-600" />
            <h2 className="font-display text-lg font-semibold tracking-tight text-ink">
              Notificações e visibilidade
            </h2>
          </header>

          <div className="divide-y divide-line/70">
            <Switch
              checked={preferences.jobAlerts}
              onChange={(value) => updatePreferences({ jobAlerts: value })}
              label="Alertas de shows e eventos"
              description="Receba um resumo diário de eventos compatíveis com o seu estilo musical."
            />
            <Switch
              checked={preferences.weeklyDigest}
              onChange={(value) => updatePreferences({ weeklyDigest: value })}
              label="Resumo semanal da rede"
              description="Um panorama das pessoas, publicações e oportunidades da semana."
            />
            <Switch
              checked={preferences.newPostAlerts}
              onChange={(value) => updatePreferences({ newPostAlerts: value })}
              label="Novas publicações"
              description="Avisos em tempo real quando alguém da sua rede publica."
            />

            <Switch
              checked={preferences.theme === "dark"}
              onChange={(value) => toggleTheme(value ? "dark" : "light")}
              label="Tema escuro"
              description="Alterna a aparência da rede para um tema mais escuro."
              icon={preferences.theme === "dark" ? <Moon size={14} className="text-brand-600" /> : <Sun size={14} className="text-brand-600" />}
            />
          </div>

          <div className="mt-5 border-t border-line/70 pt-5">
            <Field label="Visibilidade do perfil" id="settings-visibility">
              <select
                id="settings-visibility"
                value={preferences.profileVisibility}
                onChange={(event) =>
                  updatePreferences({ profileVisibility: event.target.value })
                }
                className="field cursor-pointer"
              >
                {VISIBILITY.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </Field>

            <div className="mt-4">
              <Field label="Idioma da interface" id="settings-language">
                <select
                  id="settings-language"
                  value={preferences.language}
                  onChange={(event) => updatePreferences({ language: event.target.value })}
                  className="field cursor-pointer"
                >
                  <option value="pt-BR">Português (Brasil)</option>
                  <option value="en-US">English (US)</option>
                  <option value="es-ES">Español</option>
                </select>
              </Field>
            </div>
          </div>

          <p className="mt-5 flex items-start gap-2 rounded-xl bg-brand-50/70 px-3.5 py-3 text-[11.5px] leading-relaxed text-brand-900/80">
            <Eye size={14} className="mt-0.5 shrink-0" />
            As preferências são salvas neste navegador — nenhuma informação sai do dispositivo.
          </p>
        </section>
      )}

      {tab === "conta" && (
        <section className="card divide-y divide-line/70">
          <div className="flex items-start gap-4 p-5 sm:p-6">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700">
              <KeyRound size={18} />
            </span>
            <div className="min-w-0 flex-1">
              <h2 className="text-[13.5px] font-semibold text-ink">E-mail de acesso</h2>
              <p className="mt-1 text-xs text-muted">{user.email}</p>
            </div>
            <Button variant="secondary" size="sm" onClick={() => toast("Edição de e-mail disponível em breve")}>
              Alterar
            </Button>
          </div>

          <div className="flex items-start gap-4 p-5 sm:p-6">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700">
              <ShieldCheck size={18} />
            </span>
            <div className="min-w-0 flex-1">
              <h2 className="text-[13.5px] font-semibold text-ink">Senha</h2>
              <p className="mt-1 text-xs text-muted">
                Última alteração há 3 meses. Recomendamos trocar a senha a cada 6 meses.
              </p>
            </div>
            <Button variant="secondary" size="sm" onClick={() => toast("Redefinição de senha disponível em breve")}>
              Trocar senha
            </Button>
          </div>

          <div className="flex items-start gap-4 p-5 sm:p-6">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700">
              <RotateCcw size={18} />
            </span>
            <div className="min-w-0 flex-1">
              <h2 className="text-[13.5px] font-semibold text-ink">Dados de demonstração</h2>
              <p className="mt-1 text-xs text-muted">
                Restaura conexões, itens salvos, publicações e mensagens ao estado inicial.
              </p>
            </div>
            <Button variant="secondary" size="sm" onClick={restoreDemo}>
              Restaurar
            </Button>
          </div>

          <div className="flex items-start gap-4 p-5 sm:p-6">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#fbeeea] text-[#9a2f1d]">
              <LogOut size={18} />
            </span>
            <div className="min-w-0 flex-1">
              <h2 className="text-[13.5px] font-semibold text-ink">Sair da conta</h2>
              <p className="mt-1 text-xs text-muted">
                Você precisará entrar novamente para acessar o feed e as mensagens.
              </p>
            </div>
            <Button as={Link} to="/login" variant="danger" size="sm">
              Sair
            </Button>
          </div>
        </section>
      )}

      <SiteFooter />
    </div>
  );
}

function Field({ label, id, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-xs font-semibold text-ink-soft">
        {label}
      </label>
      {children}
    </div>
  );
}
