import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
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
} from "lucide-react";

import foneImg from "@/assets/fone-bluetooth.jpg";
import airFryerImg from "@/assets/air-fryer.jpg";
import smartTvImg from "@/assets/smart-tv.jpg";
import smartphoneImg from "@/assets/smartphone.jpg";

const WHATSAPP_URL = "https://chat.whatsapp.com/CLpyNGRekq2Jjx5PxH3Nxa?mode=gi_t";

export const Route = createFileRoute("/")({
  component: Landing,
  head: () => ({
    meta: [
      { title: "ML Super Vendas — Grupo VIP de Achadinhos do Mercado Livre" },
      {
        name: "description",
        content:
          "Entre no grupo VIP do WhatsApp e receba achadinhos, cupons e promoções relâmpago do Mercado Livre antes de todo mundo. Últimas vagas disponíveis.",
      },
      { property: "og:title", content: "ML Super Vendas — Grupo VIP no WhatsApp" },
      {
        property: "og:description",
        content: "Achadinhos, cupons e descontos absurdos do Mercado Livre direto no seu WhatsApp.",
      },
    ],
  }),
});

function useCountdown(seconds: number) {
  const [t, setT] = useState(seconds);
  useEffect(() => {
    const i = setInterval(() => setT((s) => (s > 0 ? s - 1 : seconds)), 1000);
    return () => clearInterval(i);
  }, [seconds]);
  const h = String(Math.floor(t / 3600)).padStart(2, "0");
  const m = String(Math.floor((t % 3600) / 60)).padStart(2, "0");
  const s = String(t % 60).padStart(2, "0");
  return { h, m, s };
}

function CTA({ label = "QUERO ENTRAR NO GRUPO VIP", className = "" }) {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-center justify-center gap-3 rounded-full bg-[var(--gradient-cta)] px-8 py-5 text-base sm:text-lg font-extrabold uppercase tracking-wide text-whatsapp-foreground shadow-[var(--shadow-cta)] transition-transform hover:scale-[1.03] active:scale-100 animate-pulse-glow ${className}`}
      style={{ background: "var(--gradient-cta)" }}
    >
      <MessageCircle className="h-6 w-6" />
      {label}
    </a>
  );
}

function Landing() {
  const { h, m, s } = useCountdown(3 * 3600 + 47 * 60);
  const vagas = 17;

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

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 pt-12 pb-16 sm:pt-20 sm:pb-24">
        <div className="flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-xs sm:text-sm font-semibold text-primary">
            <Zap className="h-4 w-4" /> ML SUPER VENDAS — GRUPO VIP
          </div>

          <h1 className="mt-6 text-4xl sm:text-6xl lg:text-7xl font-black leading-[1.05] tracking-tight">
            Achadinhos do Mercado Livre que{" "}
            <span className="text-primary">somem em minutos</span> —
            <br className="hidden sm:block" /> direto no seu WhatsApp.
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
                <Clock className="h-4 w-4" /> Fecha em {h}:{m}:{s}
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
            <CTA />
            <p className="flex items-center gap-2 text-xs text-muted-foreground">
              <ShieldCheck className="h-4 w-4 text-whatsapp" /> 100% gratuito · Cancele quando quiser
            </p>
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
            { icon: ShieldCheck, title: "Sem pegadinha", desc: "Links de afiliado oficiais do Mercado Livre. Compra segura." },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="rounded-2xl border border-border bg-card p-6 transition hover:border-primary/50">
              <Icon className="h-8 w-8 text-primary" />
              <h3 className="mt-4 text-lg font-bold">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Social proof */}
      <section className="mx-auto max-w-6xl px-4 pb-20">
        <div className="grid gap-5 md:grid-cols-3">
          {[
            { name: "Marina S.", text: "Comprei uma air fryer por R$ 189. No dia seguinte tava R$ 499. Surreal." },
            { name: "Rafael T.", text: "Já economizei mais de R$ 2.000 em 3 meses. Vale cada notificação." },
            { name: "Juliana P.", text: "O cupom secreto da semana passada me deu R$ 80 de desconto. Inacreditável." },
          ].map((t) => (
            <div key={t.name} className="rounded-2xl border border-border bg-card p-6">
              <div className="flex gap-1 text-primary">{"★★★★★"}</div>
              <p className="mt-3 text-sm text-foreground">"{t.text}"</p>
              <p className="mt-4 text-xs font-semibold text-muted-foreground">— {t.name}</p>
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
            { n: "03", title: "Compre e economize", desc: "Recebe o link, abre no Mercado Livre e finaliza a compra." },
          ].map((s) => (
            <div key={s.n} className="rounded-2xl border border-border bg-card p-6">
              <span className="text-4xl font-black text-primary">{s.n}</span>
              <h3 className="mt-3 text-lg font-bold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-4 pb-20">
        <h2 className="text-center text-3xl sm:text-4xl font-black">Perguntas frequentes</h2>
        <div className="mt-8 space-y-3">
          {[
            { q: "É realmente grátis?", a: "Sim, 100% gratuito. Ganhamos uma pequena comissão do Mercado Livre quando você compra — sem custo extra pra você." },
            { q: "Vou receber spam?", a: "Não. Apenas administradores postam, e só os melhores achadinhos do dia." },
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
          <div className="mt-8">
            <CTA label="GARANTIR MINHA VAGA AGORA" />
          </div>
        </div>
      </section>

      <footer className="border-t border-border py-8 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} ML Super Vendas · Não somos afiliados oficiais do Mercado Livre. Usamos links de afiliado.
      </footer>

      {/* Sticky mobile CTA */}
      <div className="fixed bottom-4 left-4 right-4 z-50 sm:hidden">
        <CTA className="w-full" label="ENTRAR NO GRUPO VIP" />
      </div>
    </main>
  );
}
