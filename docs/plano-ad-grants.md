# Plano: aprovação do site no Google Ad Grants

Fonte: política de sites do Ad Grants (support.google.com/nonprofits/answer/1657899).
Domínio oficial: `https://www.igrejabatistabethel.com.br` (apex redireciona para o `www`).

## Já resolvido
- DNS: domínio servindo o site da Vercel em HTTPS (antes devolvia 403).
- `sitemap.ts`, `robots.ts` e `layout.tsx` com o domínio correto (merge na master; deploy em andamento no momento da escrita).

## Dados que só a igreja pode fornecer (bloqueiam a Fase 1)
- [ ] Razão social e CNPJ (hoje só existe como chave PIX: `04.198.205/0001-84`)
- [ ] Endereço completo com número da R. Treze, Vila Isabel
- [ ] Texto de missão/visão e valores, em 2 a 4 frases
- [ ] Lista real de programas e ações sociais (frequência, público, onde acontece)
- [ ] E-mail e telefone oficiais para contato
- [ ] Decisão sobre doações: manter PIX como única forma ou incluir dados bancários

## Fase 1: páginas com conteúdo próprio (maior peso na reprovação)
Hoje o menu é só de âncoras numa página única. Criar rotas reais e linkar no Header/Footer:

| Rota | Conteúdo | Origem |
|---|---|---|
| `/sobre` | Missão, visão, crenças, liderança, CNPJ, endereço completo | novo + `content/site.ts` |
| `/programas` | Ministérios e PGMs, um bloco de texto por programa (mínimo ~150 palavras cada) | `content/ministries.ts`, `groups.ts` |
| `/acao-social` | Projetos sociais, quem é atendido, como ajudar, transparência | hoje só seção da home |
| `/cultos` | Horários, o que esperar da primeira visita, FAQ | `content/services.ts`, `faq.ts` |
| `/contato` | Endereço, mapa, telefone, WhatsApp, e-mail, horários | `content/site.ts` |
| `/doe` | Página dedicada: por que doar, como o dinheiro é usado, PIX com CNPJ e razão social | `PixSection` |
| `/blog` ou `/noticias` | 3 a 5 textos iniciais (eventos, estudos, ações) | novo |

Regras: texto original em HTML, sem depender de PDF ou de embed do YouTube sem texto de apoio; nenhuma página "em construção".

## Fase 2: técnica e SEO
- Cada rota com `metadata` próprio (title, description, canonical) e entrada no `sitemap.ts`.
- Rodapé em todas as páginas com razão social, CNPJ, endereço, e-mail e link para `/doe` e `/privacidade`.
- Links do Header/Footer passam de `#ancora` para rotas; manter as âncoras só dentro da home.
- Verificar links quebrados (rotas, redes sociais, WhatsApp, Maps) depois do deploy.

## Fase 3: performance (mobile)
- `public/` e `fotos/` somam ~29 MB cada. Converter para WebP/AVIF, redimensionar e usar `next/image` com `sizes`.
- Medir PageSpeed mobile antes e depois. A API pública estourou a cota hoje; usar Lighthouse local (`npx lighthouse`) ou tentar de novo mais tarde.
- Meta: Performance mobile >= 80, sem aviso de conteúdo misto.

## Fase 4: reenvio
- Rodar a checklist da política de sites do começo ao fim.
- Reenviar a ativação do Google Ad Grants na conta do Google for Nonprofits e, se pedido, usar o formulário de domínio adicional (análise de 3 a 5 dias úteis).

## Fora de escopo
- AdSense ou qualquer anúncio de terceiros (proibido pela política).
- Loja online, afiliados, multi-idioma.

## Sugestão de ordem de trabalho
1. Coletar os dados acima com a liderança.
2. Fase 1 em uma branch, uma rota por commit, com `npm run build` e `tsc` limpos.
3. Fase 2 junto, na mesma branch.
4. Fase 3 em branch separada (muda muitos binários).
5. Deploy, medição e reenvio.
