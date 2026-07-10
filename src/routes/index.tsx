import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import {
  Flame,
  Clock,
  MessageCircle,
  ShieldCheck,
  Zap,
  BadgePercent,
  BellRing,
  Check,
  Star,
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
          "Achadinhos, cupons e erros de preço direto no seu WhatsApp. Grupo VIP grátis, últimas vagas.",
      },
      { property: "og:title", content: "Grupo VIP de Achadinhos — ML Super Vendas" },
      { property: "og:description", content: "Descontos absurdos direto no seu WhatsApp." },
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
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "É grátis?", acceptedAnswer: { "@type": "Answer", text: "Sim, 100% gratuito." } },
            { "@type": "Question", name: "Quantas mensagens por dia?", acceptedAnswer: { "@type": "Answer", text: "De 3 a 8, só os melhores achadinhos." } },
            { "@type": "Question", name: "Posso sair quando quiser?", acceptedAnswer: { "@type": "Answer", text: "Sim, é só sair do grupo." } },
          ],
        }),
      },
    ],
  }),
});

const COUNTDOWN_MINUTES = 30;
const COUNTDOWN_KEY = "mlsv_countdown_end";

function useDailyCountdown() {
  const [now, setNow] = useState<Date | null>(null);
  const [end, setEnd] = useState<number | null>(null);

  useEffect(() => {
    let target: number;
    try {
      const stored = Number(sessionStorage.getItem(COUNTDOWN_KEY));
      if (stored && stored > Date.now()) {
        target = stored;
      } else {
        target = Date.now() + COUNTDOWN_MINUTES * 60 * 1000;
        sessionStorage.setItem(COUNTDOWN_KEY, String(target));
      }
    } catch {
      target = Date.now() + COUNTDOWN_MINUTES * 60 * 1000;
    }
    setEnd(target);
    setNow(new Date());
    const i = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(i);
  }, []);

  return useMemo(() => {
    if (!now || !end) return { h: "--", m: "--", s: "--" };
    const diff = Math.max(0, Math.floor((end - now.getTime()) / 1000));
    return {
      h: String(Math.floor(diff / 3600)).padStart(2, "0"),
      m: String(Math.floor((diff % 3600) / 60)).padStart(2, "0"),
      s: String(diff % 60).padStart(2, "0"),
    };
  }, [now, end]);
}

function CTA({
  label = "QUERO ENTRAR NO GRUPO GRÁTIS",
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
      onClick={() => track("click_whatsapp", { source, label })}
      className={`inline-flex items-center justify-center gap-3 rounded-full px-8 py-5 text-base font-black uppercase tracking-wide text-whatsapp-foreground shadow-[var(--shadow-cta)] ring-4 ring-primary/25 transition-transform hover:scale-[1.04] active:scale-100 animate-pulse-glow sm:text-lg ${className}`}
      style={{ background: "var(--gradient-cta)" }}
    >
      <MessageCircle className="h-6 w-6" />
      {label}
    </a>
  );
}

const ACTIVITIES = [
  "Ana pegou Air Fryer por R$ 189",
  "Carlos economizou R$ 1.400 na Smart TV",
  "Juliana comprou Fone por R$ 29",
  "Rafael garantiu Smartphone com 55% OFF",
  "Marina achou cupom de R$ 100",
];

function LiveActivity() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % ACTIVITIES.length), 3200);
    return () => clearInterval(t);
  }, []);
  return (
    <div
      key={i}
      className="mx-auto flex max-w-md items-center gap-2 rounded-full border border-primary/30 bg-card/80 px-4 py-2 text-xs text-foreground backdrop-blur animate-in fade-in slide-in-from-bottom-2"
    >
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
      </span>
      <span className="truncate">{ACTIVITIES[i]} · agora</span>
    </div>
  );
}

function Landing() {
  const { h, m, s } = useDailyCountdown();
  const vagas = 17;

  useEffect(() => {
    captureUtms();
    track("view_content", { page: "landing" });
  }, []);

  return (
    <main className="min-h-screen text-foreground" style={{ background: "var(--gradient-hero)" }}>
      {/* Scarcity bar */}
      <div className="w-full bg-accent py-2 text-center text-xs font-bold uppercase tracking-wide text-accent-foreground">
        <span className="inline-flex items-center gap-2">
          <Flame className="h-3.5 w-3.5" /> Últimas {vagas} vagas · fecha hoje {h}:{m}:{s}
        </span>
      </div>

      {/* Hero */}
      <section className="mx-auto max-w-3xl px-5 pt-12 pb-16 text-center sm:pt-20">
        <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
          <BadgePercent className="h-3.5 w-3.5" /> Grupo VIP no WhatsApp · Grátis
        </span>

        <h1 className="mt-6 text-4xl font-black leading-[1.05] tracking-tight sm:text-6xl">
          Economize até <span className="text-accent">70%</span> em achadinhos{" "}
          <span className="text-primary">no seu WhatsApp</span>
        </h1>

        <p className="mt-5 text-base text-muted-foreground sm:text-lg">
          Cupons, erros de preço e ofertas relâmpago enviadas todo dia. Sem spam.
        </p>

        {/* Social proof row */}
        <div className="mt-6 flex flex-col items-center gap-3">
          <div className="flex items-center gap-3">
            <div className="flex -space-x-2">
              {["#22c55e", "#f97316", "#a855f7", "#0ea5e9"].map((c) => (
                <span
                  key={c}
                  className="h-7 w-7 rounded-full border-2 border-background"
                  style={{ background: c }}
                />
              ))}
            </div>
            <div className="text-left text-xs">
              <div className="flex items-center gap-1 text-accent">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-3 w-3 fill-current" />
                ))}
                <span className="ml-1 font-bold text-foreground">4.9</span>
              </div>
              <p className="text-muted-foreground">+1.000 membros ativos</p>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center gap-3">
          <CTA source="hero" />
          <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <ShieldCheck className="h-3.5 w-3.5 text-primary" /> 100% grátis · Sem cadastro · Saia
            quando quiser
          </p>
        </div>

        <div className="mt-8">
          <LiveActivity />
        </div>
      </section>

      {/* Benefits strip */}
      <section className="mx-auto max-w-4xl px-5 pb-16">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            { icon: Zap, title: "Ofertas relâmpago", desc: "Antes de esgotar" },
            { icon: BadgePercent, title: "Cupons exclusivos", desc: "Só quem tá no grupo" },
            { icon: BellRing, title: "3 a 8 achados/dia", desc: "Curados, sem spam" },
          ].map((b) => (
            <div
              key={b.title}
              className="flex items-center gap-3 rounded-2xl bg-card p-4 ring-1 ring-border"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <b.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-bold">{b.title}</p>
                <p className="text-xs text-muted-foreground">{b.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Products */}
      <section className="mx-auto max-w-5xl px-5 pb-16">
        <h2 className="text-center text-2xl font-black sm:text-3xl">Achadinhos de ontem</h2>
        <p className="mt-2 text-center text-sm text-muted-foreground">
          Toque no produto e receba os próximos no WhatsApp
        </p>
        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            { img: foneImg, name: "Fone Bluetooth", from: "R$ 129", price: "R$ 29", off: "-77%" },
            { img: airFryerImg, name: "Air Fryer 4L", from: "R$ 499", price: "R$ 189", off: "-62%" },
            { img: smartTvImg, name: 'Smart TV 50"', from: "R$ 2.899", price: "R$ 1.499", off: "-48%" },
            { img: smartphoneImg, name: "Smartphone 128GB", from: "R$ 1.999", price: "R$ 899", off: "-55%" },
          ].map((p) => (
            <a
              key={p.name}
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("click_whatsapp", { source: "product_card", product: p.name })}
              className="group block overflow-hidden rounded-2xl bg-card ring-1 ring-border transition hover:-translate-y-1 hover:ring-primary/60 hover:shadow-[var(--shadow-cta)]"
            >
              <div className="relative">
                <img
                  src={p.img}
                  alt={p.name}
                  loading="lazy"
                  className="h-40 w-full object-cover transition group-hover:scale-105"
                />
                <span className="absolute top-2 right-2 rounded-full bg-accent px-2 py-0.5 text-[10px] font-black text-accent-foreground">
                  {p.off}
                </span>
                <span className="absolute bottom-2 left-2 inline-flex items-center gap-1 rounded-full bg-primary px-2.5 py-1 text-[10px] font-bold text-primary-foreground shadow-lg">
                  <MessageCircle className="h-3 w-3" /> Pegar no grupo
                </span>
              </div>
              <div className="p-4">
                <p className="text-xs text-muted-foreground">{p.name}</p>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="text-xs text-muted-foreground line-through">{p.from}</span>
                  <span className="text-lg font-black text-primary">{p.price}</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-3xl px-5 pb-16">
        <h2 className="text-center text-2xl font-black sm:text-3xl">Quem tá no grupo, ama</h2>
        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          {[
            { n: "Camila R.", t: "Comprei um fone que tava R$ 299 por R$ 29. Achei que era golpe, chegou perfeito 😍" },
            { n: "Rodrigo M.", t: "Já economizei uns R$ 800 em 2 meses. Vale demais." },
            { n: "Patrícia L.", t: "As ofertas somem rápido mesmo. Fico com o WhatsApp aberto haha" },
            { n: "Tiago S.", t: "Cupom exclusivo que peguei aqui pagou o mês da minha internet." },
          ].map((t) => (
            <div key={t.n} className="rounded-2xl bg-card p-4 ring-1 ring-border">
              <div className="flex items-center gap-1 text-accent">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-current" />
                ))}
              </div>
              <p className="mt-2 text-sm">{t.t}</p>
              <p className="mt-2 text-xs font-bold text-muted-foreground">— {t.n}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-3xl px-5 pb-16">
        <h2 className="text-center text-2xl font-black sm:text-3xl">Como funciona</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {[
            { n: "1", t: "Toque no botão", d: "Abre direto o WhatsApp" },
            { n: "2", t: "Entre no grupo", d: "Grátis, em 5 segundos" },
            { n: "3", t: "Receba os achados", d: "3 a 8 ofertas por dia" },
          ].map((s) => (
            <div key={s.n} className="rounded-2xl bg-card p-5 text-center ring-1 ring-border">
              <div
                className="mx-auto flex h-10 w-10 items-center justify-center rounded-full text-sm font-black text-primary-foreground"
                style={{ background: "var(--gradient-cta)" }}
              >
                {s.n}
              </div>
              <p className="mt-3 text-sm font-bold">{s.t}</p>
              <p className="text-xs text-muted-foreground">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-2xl px-5 pb-16">
        <h2 className="text-center text-2xl font-black sm:text-3xl">Dúvidas rápidas</h2>
        <div className="mt-8 space-y-3">
          {[
            { q: "É grátis mesmo?", a: "Sim. 100% gratuito, sem pegadinha." },
            { q: "Vou receber spam?", a: "Não. Só admins postam, de 3 a 8 achadinhos por dia." },
            { q: "Como vocês ganham?", a: "Somos afiliados. Você paga o mesmo preço, nós ganhamos comissão da loja." },
            { q: "Posso sair depois?", a: "Claro, é só sair do grupo. Zero burocracia." },
          ].map((f) => (
            <details
              key={f.q}
              className="group rounded-2xl bg-card p-4 ring-1 ring-border open:ring-primary/40"
            >
              <summary className="flex cursor-pointer items-center justify-between text-sm font-bold">
                {f.q}
                <span className="text-primary transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-2 text-sm text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-2xl px-5 pb-24 text-center">
        <div className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-3 py-1 text-xs font-bold text-accent">
          <Flame className="h-3.5 w-3.5" /> Restam só {vagas} vagas hoje
        </div>
        <h2 className="mt-4 text-3xl font-black sm:text-4xl">
          Não perca o próximo <span className="text-primary">achadinho</span>
        </h2>
        <p className="mt-3 text-sm text-muted-foreground">
          Fecha em <span className="font-mono font-bold text-accent">{h}:{m}:{s}</span> · quando
          fechar, fecha.
        </p>
        <div className="mt-6">
          <CTA source="final" label="GARANTIR MINHA VAGA GRÁTIS" />
        </div>
        <ul className="mt-6 flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
          {["Sem cadastro", "Sem cartão", "Sem spam", "Saia quando quiser"].map((t) => (
            <li key={t} className="inline-flex items-center gap-1">
              <Check className="h-3 w-3 text-primary" /> {t}
            </li>
          ))}
        </ul>
      </section>

      <footer className="border-t border-border py-6 text-center text-xs text-muted-foreground">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link to="/privacidade" className="hover:text-primary">Privacidade</Link>
          <span>·</span>
          <Link to="/termos" className="hover:text-primary">Termos</Link>
          <span>·</span>
          <Link to="/cadastro" className="hover:text-primary">Cadastro</Link>
        </div>
        <p className="mt-2 mb-24 sm:mb-2">© {new Date().getFullYear()} ML Super Vendas</p>
      </footer>

      {/* Sticky mobile CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-primary/30 bg-background/95 px-4 py-3 backdrop-blur sm:hidden">
        <CTA className="w-full !py-4 !text-sm" source="sticky_mobile" label="ENTRAR NO GRUPO GRÁTIS" />
        <p className="mt-1 text-center text-[10px] text-muted-foreground">
          +1.000 membros · Últimas {vagas} vagas
        </p>
      </div>
    </main>
  );
}
