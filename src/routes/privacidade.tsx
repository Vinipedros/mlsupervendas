import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/privacidade")({
  component: PrivacidadePage,
  head: () => ({
    meta: [
      { title: "Política de Privacidade — ML Super Vendas" },
      {
        name: "description",
        content:
          "Política de privacidade da ML Super Vendas. Saiba como tratamos seus dados ao se cadastrar no grupo VIP do WhatsApp.",
      },
      { property: "og:title", content: "Política de Privacidade — ML Super Vendas" },
      {
        property: "og:description",
        content:
          "Como a ML Super Vendas trata seus dados ao se cadastrar no grupo VIP do WhatsApp — de acordo com a LGPD.",
      },
      { property: "og:url", content: "https://mlsupervendas.lovable.app/privacidade" },
    ],
    links: [{ rel: "canonical", href: "https://mlsupervendas.lovable.app/privacidade" }],
  }),
});

function PrivacidadePage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-3xl px-5 py-12">
        <Link to="/" className="text-sm text-muted-foreground hover:underline">
          ← Voltar
        </Link>
        <h1 className="mt-6 text-3xl font-black sm:text-4xl">Política de Privacidade</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Última atualização: {new Date().toLocaleDateString("pt-BR")}
        </p>

        <section className="prose mt-8 max-w-none space-y-5 text-sm leading-relaxed text-foreground">
          <p>
            Esta página explica como a <strong>ML Super Vendas</strong> ("nós") trata os dados
            pessoais coletados em nosso site e no grupo VIP do WhatsApp, em conformidade com a
            Lei Geral de Proteção de Dados (Lei nº 13.709/2018 — LGPD).
          </p>

          <h2 className="text-xl font-bold">1. Dados que coletamos</h2>
          <p>
            Coletamos apenas as informações que você nos fornece voluntariamente ao se
            cadastrar: nome e número de WhatsApp. Também coletamos dados de navegação
            anonimizados (página visitada, origem do tráfego, dispositivo) através de
            cookies e pixels de marketing.
          </p>

          <h2 className="text-xl font-bold">2. Como usamos seus dados</h2>
          <ul className="list-disc pl-5">
            <li>Enviar o convite do grupo VIP no WhatsApp.</li>
            <li>Informar sobre achadinhos, cupons e promoções do ecommerce.</li>
            <li>Medir a eficácia das nossas campanhas (Meta Ads, Google Ads, TikTok Ads).</li>
          </ul>

          <h2 className="text-xl font-bold">3. Compartilhamento</h2>
          <p>
            Não vendemos seus dados. Compartilhamos informações apenas com provedores de
            tecnologia necessários para operar o site e as campanhas (Meta, Google, TikTok),
            sempre dentro do escopo de cada plataforma.
          </p>

          <h2 className="text-xl font-bold">4. Links de afiliado</h2>
          <p>
            Os produtos divulgados no grupo VIP são links de afiliado oficiais do ecommerce.
            Recebemos uma pequena comissão por compras realizadas, sem nenhum custo
            extra para você.
          </p>

          <h2 className="text-xl font-bold">5. Seus direitos</h2>
          <p>
            Você pode solicitar a qualquer momento acesso, correção ou exclusão dos seus
            dados, além de revogar o consentimento, enviando uma mensagem dentro do grupo
            VIP ou saindo dele.
          </p>

          <h2 className="text-xl font-bold">6. Contato</h2>
          <p>
            Dúvidas sobre privacidade podem ser enviadas diretamente pelo nosso grupo VIP
            no WhatsApp.
          </p>
        </section>
      </div>
    </main>
  );
}
