import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { z } from "zod";
import { MessageCircle, ShieldCheck, Flame, Clock, CheckCircle2 } from "lucide-react";
import { captureUtms, getUtms, track } from "@/lib/tracking";

const WHATSAPP_URL = "https://chat.whatsapp.com/CLpyNGRekq2Jjx5PxH3Nxa?mode=gi_t";

const schema = z.object({
  name: z.string().trim().min(2, "Informe seu nome").max(80, "Nome muito longo"),
  whatsapp: z
    .string()
    .trim()
    .min(10, "Informe um WhatsApp válido")
    .max(20, "WhatsApp inválido")
    .regex(/^[0-9()\s\-+]+$/, "Use apenas números"),
  consent: z.literal(true, { message: "É necessário aceitar para continuar" }),
});

export const Route = createFileRoute("/cadastro")({
  component: CadastroPage,
  head: () => ({
    meta: [
      { title: "Cadastro VIP — Receba achadinhos do Mercado Livre" },
      {
        name: "description",
        content:
          "Cadastre-se em 30 segundos e entre no grupo VIP do WhatsApp da ML Super Vendas. Achadinhos, cupons e ofertas relâmpago do Mercado Livre.",
      },
      { property: "og:title", content: "Cadastro VIP — ML Super Vendas" },
      { property: "og:description", content: "Garanta sua vaga no grupo VIP do WhatsApp." },
      { property: "og:url", content: "https://mlsupervendas.lovable.app/cadastro" },
    ],
    links: [{ rel: "canonical", href: "https://mlsupervendas.lovable.app/cadastro" }],
  }),
});

function CadastroPage() {
  const [name, setName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<{ name?: string; whatsapp?: string; consent?: string }>({});
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    captureUtms();
    track("view_content", { page: "cadastro" });
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = schema.safeParse({ name, whatsapp, consent });
    if (!result.success) {
      const fieldErrors: typeof errors = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0] as keyof typeof errors;
        fieldErrors[key] = issue.message;
      }
      setErrors(fieldErrors);
      return;
    }
    setErrors({});
    setSubmitting(true);
    track("lead", { name, whatsapp, ...getUtms() });
    setDone(true);
    setTimeout(() => {
      window.location.href = WHATSAPP_URL;
    }, 1200);
  };

  return (
    <main className="min-h-screen bg-gradient-hero text-foreground">
      <div className="mx-auto flex min-h-screen max-w-xl flex-col justify-center px-5 py-10">
        <div className="mb-6 flex items-center justify-center gap-2 rounded-full bg-destructive/10 px-4 py-2 text-sm font-semibold text-destructive">
          <Flame className="h-4 w-4" />
          <span>Últimas 17 vagas restantes</span>
        </div>

        <div className="rounded-3xl border border-border bg-card p-7 shadow-cta">
          <div className="mb-5 text-center">
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Entrar no Grupo VIP
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Preencha seus dados e receba o convite agora mesmo no WhatsApp.
            </p>
          </div>

          {!done ? (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <label htmlFor="name" className="mb-1 block text-sm font-semibold">
                  Seu nome
                </label>
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  maxLength={80}
                  autoComplete="name"
                  placeholder="Como podemos te chamar?"
                  className="w-full rounded-xl border border-input bg-background px-4 py-3 text-base outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30"
                />
                {errors.name && (
                  <p className="mt-1 text-xs font-medium text-destructive">{errors.name}</p>
                )}
              </div>

              <div>
                <label htmlFor="whatsapp" className="mb-1 block text-sm font-semibold">
                  Seu WhatsApp (com DDD)
                </label>
                <input
                  id="whatsapp"
                  type="tel"
                  inputMode="tel"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  maxLength={20}
                  autoComplete="tel"
                  placeholder="(11) 99999-9999"
                  className="w-full rounded-xl border border-input bg-background px-4 py-3 text-base outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30"
                />
                {errors.whatsapp && (
                  <p className="mt-1 text-xs font-medium text-destructive">{errors.whatsapp}</p>
                )}
              </div>

              <label className="flex items-start gap-2 text-xs text-muted-foreground">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-0.5 h-4 w-4 accent-whatsapp"
                />
                <span>
                  Autorizo receber mensagens com promoções e li a{" "}
                  <Link to="/privacidade" className="text-primary underline">Política de Privacidade</Link>.
                </span>
              </label>
              {errors.consent && (
                <p className="-mt-2 text-xs font-medium text-destructive">{errors.consent}</p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-cta px-6 py-4 text-base font-bold text-whatsapp-foreground shadow-cta transition hover:opacity-95 disabled:opacity-60 animate-pulse-glow"
              >
                <MessageCircle className="h-5 w-5" />
                QUERO MINHA VAGA NO GRUPO VIP
              </button>

              <div className="flex items-center justify-center gap-2 pt-1 text-xs text-muted-foreground">
                <ShieldCheck className="h-4 w-4" />
                <span>100% seguro · LGPD · Cancele quando quiser</span>
              </div>
            </form>
          ) : (
            <div className="py-6 text-center">
              <CheckCircle2 className="mx-auto mb-3 h-14 w-14 text-whatsapp" />
              <h2 className="text-2xl font-bold">Vaga garantida!</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Estamos te redirecionando para o grupo VIP do WhatsApp...
              </p>
              <a
                href={WHATSAPP_URL}
                onClick={() => track("click_whatsapp", { source: "cadastro_confirm" })}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-gradient-cta px-5 py-3 text-sm font-bold text-whatsapp-foreground shadow-cta"
              >
                <MessageCircle className="h-4 w-4" />
                Abrir grupo agora
              </a>
            </div>
          )}
        </div>

        <div className="mt-6 flex items-center justify-center gap-2 text-xs text-muted-foreground">
          <Clock className="h-3.5 w-3.5" />
          <span>Vagas liberadas por ordem de cadastro</span>
        </div>
      </div>
    </main>
  );
}
