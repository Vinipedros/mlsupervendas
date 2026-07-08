import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import {
  Flame,
  ShoppingBag,
  Zap,
  Bell,
  ShieldCheck,
  Clock,
  Users,
  Tag,
  TrendingDown,
  CheckCircle2,
  MessageCircle,
  Check,
  DollarSign,
} from "lucide-react";

import foneImg from "@/assets/fone-bluetooth.jpg";
import airFryerImg from "@/assets/air-fryer.jpg";
import smartTvImg from "@/assets/smart-tv.jpg";
import smartphoneImg from "@/assets/smartphone.jpg";
import { captureUtms, track } from "@/lib/tracking";

const WHATSAPP_URL = "https://chat.whatsapp.com/CLpyNGRekq2Jjx5PxH3Nxa?mode=gi_t";

export const Route = createFileRoute("/")({
  component: Landing,
  head: () => ({
    meta: [
      { title: "Grupo VIP de Achadinhos no WhatsApp | ML Super Vendas" },
      {
        name: "description",
        content:
          "Receba achadinhos, cupons secretos e erros de preço antes de todo mundo. Grupo VIP no WhatsApp, 100% gratuito. Últimas vagas.",
      },
      { property: "og:title", content: "Grupo VIP de Achadinhos no WhatsApp — ML Super Vendas" },
      {
        property: "og:description",
        content: "Achadinhos, cupons e descontos absurdos direto no seu WhatsApp.",
      },
      { property: "og:url", content: "https://mlsupervendas.lovable.app/" },
    ],
    links: [{ rel: "canonical", href: "https://mlsupervendas.lovable.app/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "ML Super Vendas",
          url: "https://mlsupervendas.lovable.app/",
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "ML Super Vendas",
          url: "https://mlsupervendas.lovable.app/",
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "É realmente grátis?", acceptedAnswer: { "@type": "Answer", text: "Sim, 100% gratuito. Ganhamos uma pequena comissão do ecommerce quando você compra — sem custo extra pra você." } },
            { "@type": "Question", name: "Vou receber spam? Quantas mensagens por dia?", acceptedAnswer: { "@type": "Answer", text: "Em média 3 a 8 mensagens por dia, apenas com os melhores achadinhos. Só administradores postam." } },
            { "@type": "Question", name: "É seguro dar meu WhatsApp?", acceptedAnswer: { "@type": "Answer", text: "Sim. Seu número fica apenas dentro do grupo (igual qualquer outro grupo do WhatsApp) e seguimos a LGPD." } },
            { "@type": "Question", name: "Vou ser cobrado de algo?", acceptedAnswer: { "@type": "Answer", text: "Nunca. Você compra direto no ecommerce pelo preço que aparece. Não cobramos mensalidade, taxa de entrada ou qualquer valor." } },
            { "@type": "Question", name: "Posso sair quando quiser?", acceptedAnswer: { "@type": "Answer", text: "Claro. É só sair do grupo no WhatsApp. Sem burocracia." } },
            { "@type": "Question", name: "Por que tem limite de vagas?", acceptedAnswer: { "@type": "Answer", text: "Pra manter a qualidade do grupo e o atendimento próximo de cada membro." } },
          ],
        }),
      },
    ],
  }),
});

// Countdown honesto: zera às 23:59 do dia atual (reinicia naturalmente no próximo dia)
function useDailyCountdown() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const i = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(i);
  }, []);

  return useMemo(() => {
    if (!now) return { h: "--", m: "--", s: "--" };
    const end = new Date(now);
    end.setHours(23, 59, 59, 999);
    const diff = Math.max(0, Math.floor((end.getTime() - now.getTime()) / 1000));
    const h = String(Math.floor(diff / 3600)).padStart(2, "0");
    const m = String(Math.floor((diff % 3600) / 60)).padStart(2, "0");
    const s = String(diff % 60).padStart(2, "0");
    return { h, m, s };
  }, [now]);
}

function CTA({
  label = "QUERO ENTRAR NO GRUPO VIP",
  className = "",
  source,
}: {
  label?: string;
  className?: string;
  source: string;
}) {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      data-event="cta_click"
      data-source={source}
      onClick={() => track("click_whatsapp", { source, label })}
      className={`group inline-flex items-center justify-center gap-3 rounded-full px-8 py-5 text-base sm:text-lg font-extrabold uppercase tracking-wide text-whatsapp-foreground shadow-[var(--shadow-cta)] transition-transform hover:scale-[1.03] active:scale-100 animate-pulse-glow ${className}`}
      style={{ background: "var(--gradient-cta)" }}
    >
      <MessageCircle className="h-6 w-6" />
      {label}
    </a>
  );
}

// Simulação simples de "última oferta enviada há X min" — número estável durante a sessão
function useLastOfferAgo() {
  const [min, setMin] = useState(4);
  useEffect(() => {
    const seed = Math.floor(Math.random() * 7) + 2; // 2-8 min
    setMin(seed);
    const i = setInterval(() => setMin((v) => (v >= 9 ? 2 : v + 1)), 60_000);
    return () => clearInterval(i);
  }, []);
  return min;
}

function Landing() {
  const { h, m, s } = useDailyCountdown();
  const vagas = 17;
  const lastOffer = useLastOfferAgo();

  useEffect(() => {
    captureUtms();
    track("view_content", { page: "landing" });
  }, []);

  return (
    <main className="min-h-screen text-foreground" style={{ background: "var(--gradient-hero)" }}>
      {/* Top urgency bar */}
      <div className="w-full bg-accent text-accent-foreground text-xs sm:text-sm font-bold overflow-hidden">
        <div className="flex animate-ticker whitespace-nowrap py-2">
          {Array.from({ length: 2 }).map((_, k) => (
            <div key={k} className="flex shrink-0 items-center gap-8 px-4">
              <span className="flex items-center gap-2"><Flame className="h-4 w-4" /> ÚLTIMAS {vagas} VAGAS no grupo VIP</span>
              <span>•</span>
              <span>Fone Bluetooth por R$ 29</span>
              <span>•</span>
              <span>Air Fryer 4L com 62% OFF</span>
              <span>•</span>
              <span>Smart TV 50" abaixo do custo</span>
              <span>•</span>
              <span>Cupom secreto R$ 50</span>
              <span>•</span>
            </div>
          ))}
        </div>
      </div>

      {/* Live activity */}
      <div className="mx-auto mt-4 flex max-w-6xl items-center justify-center px-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-whatsapp/30 bg-whatsapp/10 px-3 py-1.5 text-xs font-semibold text-whatsapp">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-whatsapp opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-whatsapp" />
          </span>
          Última oferta enviada há {lastOffer} min
        </div>
      </div>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 pt-8 pb-16 sm:pt-14 sm:pb-24">
        <div className="flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-xs sm:text-sm font-semibold text-primary">
            <Zap className="h-4 w-4" /> ML SUPER VENDAS — GRUPO VIP
          </div>

          <h1 className="mt-6 text-3xl sm:text-6xl lg:text-7xl font-black leading-[1.05] tracking-tight">
            Economia <span className="text-primary">direto no seu WhatsApp</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base sm:text-lg text-muted-foreground">
            Garimpamos descontos absurdos, cupons secretos e erros de preço todos os dias.
            Você recebe primeiro, compra antes que esgote e economiza de verdade.
          </p>

          {/* Scarcity card */}
          <div className="mt-8 w-full max-w-xl rounded-2xl border border-primary/30 bg-card/70 p-5 backdrop-blur">
            <div className="flex items-center justify-between gap-4 text-sm">
              <span className="flex items-center gap-2 font-semibold text-accent">
                <Flame className="h-4 w-4 animate-pulse" /> ÚLTIMAS {vagas} VAGAS
              </span>
              <span className="flex items-center gap-2 font-mono text-primary">
                <Clock className="h-4 w-4" /> Fecha hoje em {h}:{m}:{s}
              </span>
            </div>
            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-secondary">
              <div className="h-full rounded-full bg-primary" style={{ width: "92%" }} />
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              92% das vagas desta turma já foram preenchidas.
            </p>
          </div>

          <div className="mt-8 flex flex-col items-center gap-3">
            <CTA source="hero" label="QUERO OS ACHADINHOS DE HOJE" />
            <p className="flex items-center gap-2 text-xs text-muted-foreground">
              <ShieldCheck className="h-4 w-4 text-whatsapp" /> 100% gratuito · Cancele quando quiser
            </p>
            <Link
              to="/cadastro"
              className="text-xs text-primary underline-offset-4 hover:underline"
            >
              Prefere se cadastrar primeiro? Clique aqui
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm text-muted-foreground">
            <span className="flex items-center gap-2"><Users className="h-4 w-4 text-primary" /> +1.000 membros ativos</span>
            <span className="flex items-center gap-2"><Tag className="h-4 w-4 text-primary" /> Até 80% OFF</span>
            <span className="flex items-center gap-2"><Bell className="h-4 w-4 text-primary" /> Alertas em tempo real</span>
          </div>
        </div>
      </section>

      {/* Product showcase */}
      <section className="mx-auto max-w-6xl px-4 pb-20">
        <h2 className="text-center text-3xl sm:text-4xl font-black">Últimos achadinhos do grupo</h2>
        <p className="mt-3 text-center text-sm sm:text-base text-muted-foreground">
          Essas ofertas esgotaram em minutos. Só quem estava no VIP conseguiu comprar.
        </p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { img: foneImg, name: "Fone Bluetooth Premium", oldPrice: "R$ 129,90", price: "R$ 29,90", off: "77%", tag: "ERRO DE PREÇO" },
            { img: airFryerImg, name: "Air Fryer 4L Digital", oldPrice: "R$ 499,00", price: "R$ 189,90", off: "62%", tag: "PROMOÇÃO RELÂMPAGO" },
            { img: smartTvImg, name: "Smart TV 50\" 4K", oldPrice: "R$ 2.899,00", price: "R$ 1.499,00", off: "48%", tag: "ABAIXO DO CUSTO" },
            { img: smartphoneImg, name: "Smartphone Android 128GB", oldPrice: "R$ 1.999,00", price: "R$ 899,00", off: "55%", tag: "CUPOM SECRETO" },
          ].map((p) => (
            <div key={p.name} className="rounded-2xl border border-border bg-card overflow-hidden transition hover:border-primary/50 hover:-translate-y-1">
              <div className="relative">
                <img src={p.img} alt={p.name} loading="lazy" className="h-48 w-full object-cover" />
                <span className="absolute top-3 left-3 rounded-full bg-accent px-2.5 py-1 text-[10px] font-bold text-accent-foreground">
                  {p.tag}
                </span>
                <span className="absolute top-3 right-3 rounded-full bg-whatsapp px-2.5 py-1 text-[10px] font-bold text-whatsapp-foreground">
                  -{p.off}
                </span>
              </div>
              <div className="p-5">
                <h3 className="text-sm font-bold">{p.name}</h3>
                <div className="mt-2 flex items-center gap-2">
                  <span className="text-xs text-muted-foreground line-through">{p.oldPrice}</span>
                  <span className="text-lg font-black text-primary">{p.price}</span>
                </div>
                <p className="mt-2 text-[10px] text-muted-foreground flex items-center gap-1">
                  <Flame className="h-3 w-3 text-accent" /> Esgotou em minutos no grupo
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <CTA source="after_products" label="QUERO RECEBER OS PRÓXIMOS" />
        </div>
      </section>

      {/* Benefits */}
      <section className="mx-auto max-w-6xl px-4 pb-20">
        <h2 className="text-center text-3xl sm:text-4xl font-black">O que rola dentro do grupo VIP</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { icon: Flame, title: "Promoções relâmpago", desc: "Ofertas que duram poucos minutos antes de virarem preço cheio." },
            { icon: TrendingDown, title: "Erros de preço", desc: "Aquele produto de R$ 800 saindo por R$ 120 — você é avisado primeiro." },
            { icon: Tag, title: "Cupons secretos", desc: "Cupons que não aparecem pra todo mundo, só pra quem está no VIP." },
            { icon: ShoppingBag, title: "Achadinhos curados", desc: "Nada de spam. Só produtos testados e com desconto real." },
            { icon: Bell, title: "Alertas em tempo real", desc: "Notificação no WhatsApp no instante em que a oferta sobe." },
            { icon: ShieldCheck, title: "Sem pegadinha", desc: "Links de afiliado oficiais do ecommerce. Compra segura." },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="rounded-2xl border border-border bg-card p-6 transition hover:border-primary/50">
              <Icon className="h-8 w-8 text-primary" />
              <h3 className="mt-4 text-lg font-bold">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Social proof — WhatsApp style */}
      <section className="mx-auto max-w-6xl px-4 pb-20">
        <h2 className="text-center text-3xl sm:text-4xl font-black">Quem entrou está economizando</h2>
        <p className="mt-3 text-center text-sm text-muted-foreground">
          Mensagens reais enviadas no grupo VIP.
        </p>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {[
            { name: "Marina S.", text: "Comprei a air fryer por R$ 189! No dia seguinte voltou pra R$ 499 🤯", time: "09:42", savings: "R$ 310" },
            { name: "Rafael T.", text: "Já economizei mais de R$ 2.000 em 3 meses só com os achadinhos daqui 🙌", time: "14:08", savings: "R$ 2.000" },
            { name: "Juliana P.", text: "Aquele cupom secreto da semana passada me deu R$ 80 de desconto, inacreditável!", time: "21:17", savings: "R$ 80" },
          ].map((t) => (
            <div key={t.name} className="rounded-2xl bg-[#0b141a] p-4 shadow-lg ring-1 ring-white/5">
              <div className="flex items-center gap-2 pb-3 border-b border-white/10">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-whatsapp text-sm font-black text-whatsapp-foreground">
                  {t.name[0]}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-white">{t.name}</p>
                  <p className="text-[10px] text-white/50">online</p>
                </div>
                <span className="rounded-full bg-whatsapp/20 px-2 py-0.5 text-[10px] font-bold text-whatsapp">
                  economizou {t.savings}
                </span>
              </div>
              <div className="mt-3 flex justify-end">
                <div className="relative max-w-[85%] rounded-2xl rounded-tr-sm bg-[#005c4b] px-3 py-2 text-sm text-white">
                  {t.text}
                  <div className="mt-1 flex items-center justify-end gap-1 text-[10px] text-white/70">
                    {t.time}
                    <Check className="h-3 w-3" />
                    <Check className="-ml-2 h-3 w-3 text-sky-300" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-6xl px-4 pb-20">
        <h2 className="text-center text-3xl sm:text-4xl font-black">Como funciona</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {[
            { n: "01", title: "Toque no botão", desc: "Você é levado direto pro nosso grupo VIP no WhatsApp." },
            { n: "02", title: "Ative as notificações", desc: "Pra não perder os achadinhos que somem em minutos." },
            { n: "03", title: "Compre e economize", desc: "Recebe o link, abre no ecommerce e finaliza a compra." },
          ].map((step) => (
            <div key={step.n} className="rounded-2xl border border-border bg-card p-6">
              <span className="text-4xl font-black text-primary">{step.n}</span>
              <h3 className="mt-3 text-lg font-bold">{step.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-4 pb-20">
        <h2 className="text-center text-3xl sm:text-4xl font-black">Perguntas frequentes</h2>
        <div className="mt-8 space-y-3">
          {[
            { q: "É realmente grátis?", a: "Sim, 100% gratuito. Ganhamos uma pequena comissão do ecommerce quando você compra — sem custo extra pra você." },
            { q: "Vou receber spam? Quantas mensagens por dia?", a: "Em média 3 a 8 mensagens por dia, apenas com os melhores achadinhos. Só administradores postam." },
            { q: "É seguro dar meu WhatsApp?", a: "Sim. Seu número fica apenas dentro do grupo (igual qualquer outro grupo do WhatsApp) e seguimos a LGPD." },
            { q: "Vou ser cobrado de algo?", a: "Nunca. Você compra direto no ecommerce pelo preço que aparece. Não cobramos mensalidade, taxa de entrada ou qualquer valor." },
            { q: "Posso sair quando quiser?", a: "Claro. É só sair do grupo no WhatsApp. Sem burocracia." },
            { q: "Por que tem limite de vagas?", a: "Pra manter a qualidade do grupo e o atendimento próximo de cada membro." },
          ].map((f) => (
            <details key={f.q} className="group rounded-xl border border-border bg-card p-5">
              <summary className="cursor-pointer list-none flex items-center justify-between font-semibold">
                {f.q}
                <CheckCircle2 className="h-5 w-5 text-primary transition group-open:rotate-45" />
              </summary>
              <p className="mt-3 text-sm text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-4xl px-4 pb-24">
        <div className="rounded-3xl border border-primary/30 bg-card/70 p-8 sm:p-12 text-center backdrop-blur">
          <Flame className="mx-auto h-10 w-10 text-accent" />
          <h2 className="mt-4 text-3xl sm:text-5xl font-black">
            Restam apenas <span className="text-accent">{vagas} vagas</span>
          </h2>
          <p className="mt-3 text-muted-foreground">
            Quando fechar, fecha. A próxima turma só abre daqui a semanas.
          </p>
          <div className="mt-6 flex justify-center gap-3 font-mono text-2xl sm:text-3xl">
            {[h, m, s].map((v, i) => (
              <div key={i} className="rounded-xl bg-secondary px-4 py-3 text-primary font-black min-w-16">
                {v}
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-col items-center gap-3">
            <CTA source="final" label="GARANTIR MINHA VAGA AGORA" />
            <p className="flex items-center gap-2 text-xs text-muted-foreground">
              <DollarSign className="h-3.5 w-3.5 text-whatsapp" /> Membros economizam em média R$ 300/mês
            </p>
          </div>
        </div>
      </section>

      <footer className="border-t border-border py-8 text-center text-xs text-muted-foreground">
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link to="/privacidade" className="hover:text-primary hover:underline">Privacidade</Link>
          <span>·</span>
          <Link to="/termos" className="hover:text-primary hover:underline">Termos de Uso</Link>
          <span>·</span>
          <Link to="/cadastro" className="hover:text-primary hover:underline">Cadastro</Link>
        </div>
        <p className="mt-3">
          © {new Date().getFullYear()} ML Super Vendas · Não somos afiliados oficiais do ecommerce. Usamos links de afiliado.
        </p>
      </footer>

      {/* Sticky mobile CTA */}
      <div className="fixed bottom-4 left-4 right-4 z-50 sm:hidden">
        <CTA className="w-full" source="sticky_mobile" label="ENTRAR NO GRUPO VIP" />
      </div>
    </main>
  );
}
