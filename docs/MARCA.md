# Marca MeuPMS

## Logo
Notebook com **campainha de balcão de hotel** + texto **MeuPMS**.
- **"Meu"**: vermelho `#e23236` (o do logo do Hotel dos Nobres).
- **"PMS"**: branco no modo escuro e `#0f172a` (quase-preto azulado) no claro.
- **Notebook**: na cor do texto do tema; a **campainha é sempre vermelha**.
- Implementação: `_includes/brand.html` (SVG inline com `currentColor`) e `.logo` no CSS. O sino toca ao carregar e ao passar o mouse.
- Favicon: `assets/img/favicon.svg` (fundo `#0a0a0b`, notebook branco, campainha vermelha). Imagem de compartilhamento: `assets/img/og-image.png`.
- Propostas e descartadas: `docs/logos/`.

## Cores
| Uso | Escuro | Claro |
|---|---|---|
| Fundo | `#0a0a0b` | `#f8fafc` |
| Cartões | `#141417` | `#ffffff` |
| Linhas | `#26262b` | `#e2e8f0` |
| Texto | `#f4f4f5` | `#0f172a` |
| Texto secundário | `#a1a1aa` | `#475569` |
| Destaque (links, botões) | `#38bdf8` | `#0369a1` |
| Destaque 2 (degradês) | `#818cf8` | `#4f46e5` |
| Vermelho da marca | `#e23236` | `#e23236` |
| Vermelho escuro (selos, números, contraste AA) | `#c4202a` | `#c4202a` |

## Regras
- Não alterar as cores do logo sem aprovação.
- Mudou o logo? Atualizar favicon e imagem de compartilhamento e rodar o teste de desempenho ([DESEMPENHO.md](DESEMPENHO.md)).
- Todo par texto/fundo precisa de contraste mínimo 4,5:1 (texto grande 3:1) nos dois temas.
