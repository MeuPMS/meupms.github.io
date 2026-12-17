# SEO e Google Search Console

## Configurado
| Item | Onde | Observação |
|---|---|---|
| Título, descrição, canonical, Open Graph, Twitter Card | `jekyll-seo-tag` (`{% seo %}` no layout) | Usa `title` e `description` do front matter de cada página |
| Idioma | `<html lang>` (pt-BR ou en), `og:locale` (`pt_BR` ou `en_US`) | |
| **hreflang** | layout, a partir de `alt_url` | `pt-BR`, `en` e `x-default` (português) |
| Imagem de compartilhamento | `assets/img/og-image.png` (1200x630) via `defaults` no `_config.yml` | Fundo preto, logo e chamada |
| Dados estruturados | `_includes/jsonld.html` na home (`/` e `/en/`) | `SoftwareApplication`, idioma conforme a página |
| Sitemap e robots.txt | `jekyll-sitemap` | Inclui as páginas `/en/`; a 404 fica fora |
| Favicon | `assets/img/favicon.svg` | |

## Domínio e HTTPS
- `CNAME`: `meupms.com.br`. Certificado aprovado (válido até 2027-03-03) e **HTTPS obrigatório ligado** (via API do Pages: `https_enforced=true`).
- `url` do `_config.yml` é `https://meupms.com.br` (desde 2026-12-17): canonical, sitemap, Open Graph e hreflang usam o domínio próprio. Depois da troca, reenviar o sitemap no Google Search Console.

## Search Console
Propriedade informada: `sc-domain:meupms.com.br` (domínio). A verificação é por **registro TXT no DNS**, não por arquivo ou meta tag. Depois: enviar o sitemap em *Sitemaps*. Para uma propriedade por prefixo de URL, descomente `webmaster_verifications` no `_config.yml`.

## Regras para páginas novas
1. `title` e `description` no front matter (descrição até ~160 caracteres; se tiver `:`, entre aspas).
2. `permalink` com barra no final; `alt_url` apontando para a outra língua.
3. Um único `<h1>` e títulos em ordem (h1 → h2 → h3).
4. Imagens com `alt`, `width` e `height`.

## Validar
`bundle exec jekyll build` e conferir em `_site/`: `<title>`, `meta description`, `canonical`, `hreflang`, `og:image`, `application/ld+json`. Depois de publicar: Teste de Resultados Avançados e Inspeção de URL do Google. Desempenho: [DESEMPENHO.md](DESEMPENHO.md).
