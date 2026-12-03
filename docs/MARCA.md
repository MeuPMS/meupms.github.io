# Marca MeuPMS

## Logo
Notebook com campainha de balcão de hotel (versão "P", escolhida em 2026-12-03) + texto **MeuPMS**.

- **"Meu"**: vermelho `#e23236` (o mesmo vermelho do logo do Hotel dos Nobres).
- **"PMS"**: branco no modo escuro e preto (`#0f172a`) no modo claro.
- **Notebook**: acompanha a cor do tema; a **campainha é sempre vermelha**.
- Implementação: `_includes/brand.html` (SVG inline, usa `currentColor`) e estilos `.logo` em `assets/css/style.css`.
- Favicon: `assets/img/favicon.svg` (fundo escuro, notebook branco, campainha vermelha).
- Imagem de compartilhamento: `assets/img/og-image.png` (1200x630).
- Propostas e variações descartadas: `docs/logos/` (a pasta `docs/` não é publicada).

## Cores
| Uso | Cor |
|---|---|
| Vermelho da marca | `#e23236` |
| Destaque (links, botões) | `#38bdf8` (escuro) / `#0284c7` (claro) |
| Fundo | `#0f172a` (escuro) / `#f8fafc` (claro) |

## Regras
- Não alterar as cores do logo sem aprovação.
- Qualquer mudança de logo exige atualizar favicon e imagem de compartilhamento e rodar o teste de desempenho (`docs/DESEMPENHO.md`).
