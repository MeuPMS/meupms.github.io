# Desempenho (PageSpeed Insights)

**Regra do projeto:** toda mudança no site precisa ser testada no PageSpeed Insights **antes de publicar** (ou, no mais tardar, logo depois) e **não pode piorar a nota**. O site deve ter sempre o melhor desempenho possível.

## Metas

| Categoria | Meta mínima | Objetivo |
|---|---|---|
| Desempenho | 95 | 100 |
| Acessibilidade | 95 | 100 |
| Boas práticas | 100 | 100 |
| SEO | 100 | 100 |

Métricas de referência (mobile): LCP ≤ 2,5 s (hoje 0,9 s), TBT ≤ 200 ms (hoje 0 ms), CLS ≤ 0,1 (objetivo 0).

Se uma mudança derrubar qualquer nota abaixo da meta, ela só vai para a `main` depois de corrigida, ou com justificativa registrada aqui.

## Como testar

### 1. PageSpeed Insights (oficial)
1. Abrir https://pagespeed.web.dev/
2. Informar `https://meupms.com.br/` (e também as páginas alteradas: `/recursos/`, `/hotel-dos-nobres/`, `/sobre/`, `/contato/`, `/privacidade/`).
3. Conferir as abas **Dispositivos móveis** e **Computador**.

### 2. Lighthouse local (mesmo motor do PageSpeed)
Útil quando a API pública do Google está sem cota (erro 429) ou para testar antes de publicar. Requer Node e Chrome.

```
npx lighthouse https://meupms.com.br/ --only-categories=performance,accessibility,best-practices,seo --chrome-flags="--headless=new" --output=json --output-path=lh_mobile.json
npx lighthouse https://meupms.com.br/ --preset=desktop --only-categories=performance,accessibility,best-practices,seo --chrome-flags="--headless=new" --output=json --output-path=lh_desktop.json
```

Para testar a versão local: `bundle exec jekyll serve` e trocar a URL por `http://localhost:4000/`.

## Boas práticas já adotadas
- Sem frameworks, fontes externas nem bibliotecas JS: só um CSS e um `main.js` pequenos.
- Imagens em SVG, com `width` e `height` (evita deslocamento de layout).
- Imagem principal com `fetchpriority="high"`; imagens abaixo da dobra com `loading="lazy"`.
- Script de tema no `<head>` para não piscar ao carregar.
- Um `<h1>` por página e títulos em ordem (h1 → h2 → h3).
- Ícones SVG inline (sem requisições extras).
- Layout mobile: cabeçalho em uma linha com menu hambúrguer, botões em largura total e banner de cookies compacto. Testar sempre também em tela pequena.

## Animações
- Só `transform` e `opacity` (não causam deslocamento de layout, CLS continua 0).
- Entrada ao rolar: classe `.reveal` + `IntersectionObserver` em `assets/js/main.js`. Sem JavaScript, o conteúdo aparece normalmente.
- Imagem principal flutuando, barras do mapa de ocupação crescendo, sino do logo tocando e brilho no plano fundador.
- Tudo é desligado quando o usuário tem "reduzir movimento" ativado (`prefers-reduced-motion`).
- Não animar o elemento do LCP com opacidade (a imagem principal só flutua).

## Ao adicionar conteúdo
- Preferir SVG ou WebP; nunca imagens pesadas sem compressão.
- Sempre informar `width`, `height` e `alt`.
- Não incluir scripts de terceiros (analytics, chat, pixels) sem medir o impacto antes.
- Não pular níveis de títulos.

## Histórico de medições

| Data | URL | Mobile (Desemp. / Acess. / Boas prát. / SEO) | Desktop | Observações |
|---|---|---|---|---|
| 2026-12-03 | meupms.com.br/ | 99 / 98 / 100 / 100 | 100 / 98 / 100 / 100 | Medido com Lighthouse local (API do PageSpeed sem cota). Pendências: ordem dos títulos, descoberta do LCP e CLS 0,067 no mobile — corrigidas na sequência |
| 2026-12-03 | build local (home) | 100 / 100 / 100 / 100 | não medido | Após correções (títulos, imagens com dimensões, fetchpriority) e novo layout mobile com menu hambúrguer. CLS 0 |
| 2026-12-03 | build local (home) | 100 / 100 / 100 / 100 | não medido | Após aplicar o novo logo (SVG inline), favicon e imagem de compartilhamento. CLS 0 |
| 2026-12-03 | build local: home, /planos/, /recursos/ (mobile) | 100 / 100 / 100 / 100 nas três | não medido | Após planos, ilustrações e animações. LCP 0,9 a 1,2 s, CLS 0, TBT 0 ms |
