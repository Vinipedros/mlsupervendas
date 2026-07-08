import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/termos")({
  component: TermosPage,
  head: () => ({
    meta: [
      { title: "Termos de Uso — ML Super Vendas" },
      {
        name: "description",
        content:
          "Termos de uso da ML Super Vendas e do grupo VIP de achadinhos do ecommerce.",
      },
      { property: "og:title", content: "Termos de Uso — ML Super Vendas" },
      {
        property: "og:description",
        content:
          "Termos de uso da ML Super Vendas e do grupo VIP de achadinhos e cupons enviados no WhatsApp.",
      },
      { property: "og:url", content: "https://mlsupervendas.lovable.app/termos" },
    ],
    links: [{ rel: "canonical", href: "https://mlsupervendas.lovable.app/termos" }],
  }),
});

function TermosPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-3xl px-5 py-12">
        <Link to="/" className="text-sm text-muted-foreground hover:underline">
          ← Voltar
        </Link>
        <h1 className="mt-6 text-3xl font-black sm:text-4xl">Termos de Uso</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Última atualização: {new Date().toLocaleDateString("pt-BR")}
        </p>

        <section className="prose mt-8 max-w-none space-y-5 text-sm leading-relaxed text-foreground">
          <h2 className="text-xl font-bold">1. Sobre o serviço</h2>
          <p>
            A <strong>ML Super Vendas</strong> oferece, de forma gratuita, um grupo VIP no
            WhatsApp com divulgação de ofertas, cupons e achadinhos do ecommerce. Não
            somos afiliados oficiais nem representantes do ecommerce — atuamos como
            divulgadores através do programa de afiliados.
          </p>

          <h2 className="text-xl font-bold">2. Sem garantia de preço ou estoque</h2>
          <p>
            As ofertas divulgadas podem esgotar, ter o preço alterado ou ser removidas pelo
            vendedor a qualquer momento. Não nos responsabilizamos pela disponibilidade,
            entrega ou qualidade dos produtos — toda a compra é realizada e gerenciada
            diretamente pelo ecommerce.
          </p>

          <h2 className="text-xl font-bold">3. Conduta no grupo</h2>
          <p>
            É vedado o envio de spam, links de terceiros, conteúdo ofensivo ou divulgação
            não autorizada. Usuários que violarem essas regras podem ser removidos sem
            aviso prévio.
          </p>

          <h2 className="text-xl font-bold">4. Saída a qualquer momento</h2>
          <p>
            Você pode sair do grupo VIP a qualquer momento, sem custos nem burocracia,
            diretamente pelo WhatsApp.
          </p>

          <h2 className="text-xl font-bold">5. Alterações</h2>
          <p>
            Podemos atualizar estes termos a qualquer momento. Mudanças relevantes serão
            comunicadas no próprio grupo.
          </p>
        </section>
      </div>
    </main>
  );
}
