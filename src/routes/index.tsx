import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Flame, Clock, MessageCircle, ShieldCheck } from "lucide-react";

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
    return {
      h: String(Math.floor(diff / 3600)).padStart(2, "0"),
      m: String(Math.floor((diff % 3600) / 60)).padStart(2, "0"),
      s: String(diff % 60).padStart(2, "0"),
    };
  }, [now]);
}

function CTA({ label = "ENTRAR NO GRUPO VIP", className = "", source }: { label?: string; className?: string; source: string }) {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track("click_whatsapp", { source, label })}
      className={`inline-flex items-center justify-center gap-3 rounded-full px-10 py-5 text-lg font-black uppercase tracking-wide text-whatsapp-foreground shadow-[var(--shadow-cta)] ring-4 ring-primary/25 transition-transform hover:scale-[1.04] active:scale-100 animate-pulse-glow ${className}`}
      style={{ background: "var(--gradient-cta)" }}
    >
      <MessageCircle className="h-6 w-6" />
      {label}
    </a>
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
          <Flame className="h-3.5 w-3.5" /> Últimas {vagas} vagas
        </span>
      </div>

      {/* Hero */}
      <section className="mx-auto max-w-3xl px-5 pt-16 pb-20 text-center sm:pt-24">
        <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
          Grupo VIP no WhatsApp
        </span>

        <h1 className="mt-6 text-4xl font-black leading-[1.05] tracking-tight sm:text-6xl">
          Achadinhos <span className="text-primary">no seu WhatsApp</span>
        </h1>

        <p className="mt-5 text-base text-muted-foreground sm:text-lg">
          Descontos absurdos, todos os dias.
        </p>

        <div className="mt-8 flex flex-col items-center gap-3">
          <CTA source="hero" />
          <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <ShieldCheck className="h-3.5 w-3.5 text-primary" /> Grátis · Cancele quando quiser
          </p>
        </div>

        <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs font-mono">
          <Clock className="h-3.5 w-3.5 text-accent" />
          Fecha em <span className="font-bold text-accent">{h}:{m}:{s}</span>
        </div>
      </section>

      {/* Products */}
      <section className="mx-auto max-w-5xl px-5 pb-20">
        <h2 className="text-center text-2xl font-black sm:text-3xl">Últimos achadinhos</h2>
        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            { img: foneImg, name: "Fone Bluetooth", price: "R$ 29", off: "-77%" },
            { img: airFryerImg, name: "Air Fryer 4L", price: "R$ 189", off: "-62%" },
            { img: smartTvImg, name: 'Smart TV 50"', price: "R$ 1.499", off: "-48%" },
            { img: smartphoneImg, name: "Smartphone 128GB", price: "R$ 899", off: "-55%" },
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
                <img src={p.img} alt={p.name} loading="lazy" className="h-40 w-full object-cover transition group-hover:scale-105" />
                <span className="absolute top-2 right-2 rounded-full bg-accent px-2 py-0.5 text-[10px] font-black text-accent-foreground">
                  {p.off}
                </span>
                <span className="absolute bottom-2 left-2 inline-flex items-center gap-1 rounded-full bg-primary px-2.5 py-1 text-[10px] font-bold text-primary-foreground opacity-0 transition group-hover:opacity-100">
                  <MessageCircle className="h-3 w-3" /> Pegar no grupo
                </span>
              </div>
              <div className="p-4">
                <p className="text-xs text-muted-foreground">{p.name}</p>
                <p className="mt-1 text-lg font-black text-primary">{p.price}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-2xl px-5 pb-24 text-center">
        <h2 className="text-3xl font-black sm:text-4xl">
          Restam <span className="text-accent">{vagas} vagas</span>
        </h2>
        <p className="mt-3 text-sm text-muted-foreground">Quando fechar, fecha.</p>
        <div className="mt-6">
          <CTA source="final" label="GARANTIR MINHA VAGA" />
        </div>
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
        <CTA className="w-full !py-4 !text-base" source="sticky_mobile" />
      </div>
    </main>
  );
}
