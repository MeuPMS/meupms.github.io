# Desempenho (PageSpeed Insights)

**Regra do projeto:** toda mudança no site é testada **antes de subir** e **não pode piorar as notas**. O site deve ter sempre o melhor desempenho possível.

## Metas (mobile)
| Categoria | Mínimo | Objetivo |
|---|---|---|
| Desempenho | 95 | 100 |
| Acessibilidade | 95 | 100 |
| Boas práticas | 100 | 100 |
| SEO | 100 | 100 |

Referência: LCP ≤ 2,5 s (hoje 0,9 a 1,4 s), TBT 0 ms, CLS 0. Se uma mudança derrubar uma nota abaixo da meta, corrigir antes de ir para a `main` (ou registrar a justificativa aqui).

## Como testar
### 1. Script do projeto (recomendado)
```
bash scripts/medir-desempenho.sh                # todas as páginas (pt e en), temas escuro e claro
bash scripts/medir-desempenho.sh planos/ en/    # só algumas
```
Gera o site, cria duas cópias (uma forçando tema escuro, outra o claro), serve cada uma e roda o Lighthouse mobile. Mostra as notas, LCP, CLS e as falhas. Requer Ruby/Jekyll, Node, Python e Chrome (`CHROME_PATH` se não estiver no caminho padrão).

> **Por que os dois temas?** O Chrome local pode abrir em escuro. Os primeiros testes só viram o escuro e o PageSpeed (claro) apontou contraste insuficiente. Sempre testar claro e escuro.

### 2. PageSpeed Insights (oficial)
https://pagespeed.web.dev/ com `https://meupms.com.br/` e as páginas alteradas (abas Mobile e Computador). A API pública sem chave pode dar erro 429 (cota); nesse caso usar o script.

## Boas práticas adotadas
- Sem frameworks, fontes externas nem scripts de terceiros. Ícones SVG inline.
- Imagens em SVG/WebP (largura máx. ~1100 px) com `width`, `height` e `alt`; imagem principal com `fetchpriority="high"`; as demais com `loading="lazy"`.
- Script de tema no `<head>` (sem piscar).
- Títulos em ordem; contraste mínimo 4,5:1 nos dois temas (azul `#0369a1`, selo `#c4202a`).
- Animações só com `transform`/`opacity`, desligadas com `prefers-reduced-motion`; não animar com opacidade o elemento do LCP.
- Sem JavaScript o conteúdo continua visível.

## Ao adicionar conteúdo
Preferir SVG/WebP; sempre `width`, `height`, `alt`; nada de scripts de terceiros sem medir; não pular níveis de título; textos nos dois idiomas.

## Histórico
| Data | Escopo | Mobile (desemp./acess./boas prát./SEO) | Observações |
|---|---|---|---|
| 2026-12-03 | site publicado, home | 99 / 98 / 100 / 100 | Antes das correções: ordem dos títulos, LCP, CLS 0,067 |
| 2026-12-03 | build local, home, planos, recursos, contato, hotel | 100 / 100 / 100 / 100 | Tema escuro. Planos: contraste do selo e títulos corrigidos |
| 2026-12-03 | build local, tema claro | falha de contraste no banner (azul 4,10:1) | Apontado pelo PageSpeed; azul do tema claro escurecido |
| 2026-12-03 | build local, 5 páginas, tema claro | 100 / 100 / 100 / 100 | Após o ajuste de cores |
| 2026-12-03 | script, home e planos, escuro e claro | 100 / 100 / 100 / 100 | Script `scripts/medir-desempenho.sh` validado |

| 2026-12-03 | script, 14 páginas (pt e en) x 2 temas = 28 medições | **100 / 100 / 100 / 100 em todas**; LCP 0,9 a 1,5 s; CLS 0 | Após versão em inglês, tema quase-preto e novo menu mobile |

| 2026-12-07 | script, home, en/ e planos, 2 temas | 97 a 100 / 100 / 100 / 100; LCP 0,8 a 1,1 s; CLS 0 | Após Google Analytics (gtag async), CSS embutido no `<head>` (sem requisição bloqueante) e `main.js` com `defer` no `<head>`. Oscilação de 1 a 3 pontos vem do "Max Potential FID" (script do GA); variou entre execuções |

| 2026-12-15 | script, home e en/, 2 temas | 97 a 100 / 100 / 100 / 100; LCP 1,1 a 1,2 s; CLS 0 | Nova seção de integrações (abas) na home; mesma oscilação de 1 a 3 pontos por causa do script do GA |

| 2026-12-15 | script, home e en/, 2 temas | 98 a 100 / 100 / 100 / 100; LCP 1,1 a 1,2 s; CLS 0 | Integrações com ícones, legendas e aba "Canais de venda" (Em breve) |

| 2026-12-15 | script, home e en/, 2 temas (home repetida) | 97 a 100 / 100 / 100 / 100; LCP 1,1 a 1,2 s; CLS 0 | Logotipos das marcas nas integrações (SVG embutido, sem requisições). Uma execução isolada deu LCP 2,0 s; na repetição, 1,2 s |

| 2026-12-15 | script, home e en/, 2 temas | 97 a 100 / 100 / 100 / 100; LCP 1,1 a 1,2 s; CLS 0 | Marcas tipográficas da NFS-e e da FNRH. TBT e Max Potential FID oscilam por causa do script do GA |

| 2026-12-15 | script, home e en/, 2 temas | 99 a 100 / 100 / 100 / 100; LCP 1,1 s; CLS 0 | Logos oficiais da NFS-e e da FNRH (WebP 8 KB e 5 KB, lazy); aba API removida |

| 2026-12-17 | script, home, integracoes/, en/integrations/, integracoes/google-hotel-ads/, en/integrations/nfs-e/, casos/, en/cases/; 2 temas | 97 a 100 / 100 / 100 / 100; LCP 0,9 a 1,2 s; CLS 0 | Novas páginas Integrações (lista e uma por integração) e Casos. Corrigidos: logo da NFS-e achatado no mobile (image-aspect-ratio) e contraste do selo "Disponível" (verde #166534). Home escuro deu LCP 2,3 s uma vez; na repetição, 1,2 s |
| 2026-12-18 | script, home, integracoes/, integracoes/agoda/, en/integrations/agoda/; 2 temas | 97 a 100 / 100 / 100 / 100; LCP 0,9 a 1,1 s; CLS 0 | Novo canal Agoda (Em breve), logo SVG oficial embutido (texto com a cor do tema). Home com aviso max-potential-fid (script do GA), como antes |

Registrar aqui as próximas medições.
