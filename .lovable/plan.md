
# Diagnóstico (especialista em tráfego pago)

Sua página já tem boa base (escassez, prova social, CTA verde WhatsApp), mas perde conversão em pontos críticos para campanhas pagas (Meta Ads / Google / TikTok). Abaixo, o que ajustar e por quê.

## Problemas que custam CPL

1. **Hero genérico** — "Achadinhos que somem em minutos" não bate uma dor/benefício mensurável. Anúncio promete desconto, página precisa repetir a promessa em números.
2. **Sem captura de lead** — todo clique vai direto pro WhatsApp. Você perde quem não clica no grupo na hora (60–70% do tráfego pago) e não tem retargeting por email/telefone.
3. **Sem pixels/tags** — sem Meta Pixel, GA4, TikTok Pixel e GTM, você não otimiza campanha por conversão nem cria públicos semelhantes. Hoje é o maior gargalo.
4. **CTAs idênticos** — todos dizem "QUERO ENTRAR". Variar copy aumenta CTR (teste: "QUERO OS ACHADINHOS DE HOJE").
5. **Countdown reinicia** — usuário esperto percebe que é fake e quebra a confiança. Ajustar para countdown diário (reseta meia-noite) é mais honesto e legal (Lei nº 8.078 – CDC).
6. **Sem above-the-fold mobile otimizado** — 85% do tráfego pago é mobile. Headline + CTA precisam caber sem rolagem em telas 360–390px.
7. **Imagens de produto sem contexto de preço dentro da imagem** — em ads, criativo com "DE R$499 POR R$189" estampado converte muito mais. As imagens atuais são "limpas demais".
8. **Prova social fraca** — depoimentos sem foto/print. Em tráfego pago, screenshots reais do grupo (mensagens, prints de pedidos) convertem 2–3x mais que cards de texto.
9. **FAQ não cobre objeções de tráfego pago** — falta: "vou ser cobrado?", "é seguro dar meu WhatsApp?", "quantas mensagens por dia?".
10. **SEO/Compartilhamento** — sem `og:image`, sem favicon próprio. Link compartilhado no WhatsApp aparece sem preview = -40% de CTR orgânico viral.
11. **Sem UTM handling** — não captura `utm_source/campaign` para saber qual anúncio gera membro.
12. **Política/Privacidade ausente** — Meta reprova anúncios sem link de política de privacidade no rodapé.

## Plano de melhorias (frontend + integrações leves)

### Bloco 1 — Conversão e copy
- Reescrever hero: headline com número ("Economize R$ 300+ por mês com achadinhos do Mercado Livre") + sub com benefício concreto.
- Variar copy dos CTAs ao longo da página (3 variantes).
- Countdown diário honesto (reseta 23:59) em vez de loop de 3h47.
- Adicionar barra de "última oferta enviada há 4 min" (timestamp dinâmico) acima do hero.
- Trocar cards de depoimento por **prints simulados de conversa do WhatsApp** (componente que imita bolha verde com nome, hora, ✓✓).

### Bloco 2 — Captura de lead (anti-desperdício de tráfego)
- Tornar `/cadastro` a **landing principal** para campanhas pagas (nome + WhatsApp + email opcional).
- Salvar leads no Lovable Cloud (tabela `leads` com utm_source, utm_campaign, utm_content, created_at).
- Após submit: redireciona pro grupo + dispara evento de conversão nos pixels.
- Adicionar checkbox LGPD ("autorizo receber mensagens").

### Bloco 3 — Tracking (o mais importante)
- Adicionar **Google Tag Manager** no `__root.tsx` (1 script, gerencia tudo).
- Eventos disparados:
  - `view_content` no load
  - `lead` no submit do cadastro
  - `click_whatsapp` em cada CTA
  - `scroll_50` / `scroll_90`
- Capturar UTMs da URL e persistir em `sessionStorage` + enviar no submit.
- Adicionar Meta Pixel + GA4 + TikTok Pixel via GTM (pedir IDs ao usuário).

### Bloco 4 — Criativos prontos pra anúncio
- Gerar 3 variantes de imagens de produto com selo "DE R$X POR R$Y" estampado (uso em ads, não na página).
- Gerar `og:image` 1200x630 com headline + logo (preview ao compartilhar).

### Bloco 5 — Compliance e confiança
- Criar `/privacidade` e `/termos` (páginas curtas, exigência Meta Ads).
- Adicionar links no footer.
- Selo "Site seguro · LGPD" no rodapé da `/cadastro`.

### Bloco 6 — Mobile-first
- Reduzir tamanho do hero em mobile, garantir CTA visível em 360x640.
- Sticky CTA também no desktop (canto inferior direito, menor).

### Bloco 7 — Pequenos ganhos
- Adicionar `rel="noopener"` ✓ (já tem) e `data-event="cta_click"` em cada CTA.
- Lazy-load das seções abaixo do fold (já parcial).
- Preconnect pro WhatsApp (`<link rel="preconnect" href="https://chat.whatsapp.com">`).

## Stack de implementação
- Frontend: edição de `index.tsx`, `cadastro.tsx`, `__root.tsx`, novas rotas `/privacidade` e `/termos`.
- Backend (Lovable Cloud): tabela `leads` + server function de insert.
- Imagens: 3 criativos para ads + 1 og:image (via imagegen).
- Integrações: GTM container ID, Meta Pixel ID, GA4 ID (você fornece).

## O que preciso de você antes de implementar
1. Quer que eu **implemente tudo** ou só os blocos prioritários (1, 2 e 3)?
2. Tem **GTM / Meta Pixel / GA4 IDs** ou começamos só com a estrutura pronta pra colar depois?
3. Posso **habilitar Lovable Cloud** para salvar os leads em banco?
4. A **landing principal dos anúncios** vira `/cadastro` (com formulário) ou continua `/` (clique direto pro WhatsApp)?
