# SEO e Google Search Console

Documentação de como o site é otimizado para buscadores. Atualize este arquivo a cada mudança de SEO. A pasta `docs/` não é publicada no site (está em `exclude` no `_config.yml`).

## O que já está configurado

| Item | Onde | Observação |
|---|---|---|
| Título, descrição, canonical, Open Graph e Twitter Card | plugin `jekyll-seo-tag`, tag `{% seo %}` em `_layouts/default.html` | Usa `title` e `description` do front matter de cada página |
| Descrição e título padrão do site | `_config.yml` (`title`, `tagline`, `description`) | A home usa `description` no front matter e fica "MeuPMS \| Sistema de gestão hoteleira" |
| Idioma | `_config.yml` (`lang: pt-BR`, `locale: pt_BR`) e `<html lang>` | |
| Imagem de compartilhamento | `assets/img/og-image.png` (1200x630), referenciada em `image` e `logo` no `_config.yml` | Aparece ao compartilhar em WhatsApp, LinkedIn etc. |
| Dados estruturados (JSON-LD) | `_includes/jsonld.html`, incluído só na home | Tipo `SoftwareApplication`. O `jekyll-seo-tag` também gera `WebSite` |
| Sitemap | plugin `jekyll-sitemap` → `/sitemap.xml` | A página 404 fica fora (`sitemap: false`) |
| robots.txt | gerado pelo `jekyll-sitemap` → `/robots.txt` | Já aponta para o sitemap |
| Favicon | `assets/img/favicon.svg` | |
| Páginas | `index.md`, `recursos.md`, `hotel-dos-nobres.md`, `sobre.md`, `contato.md`, `privacidade.md`, `planos.md` | Cada uma tem `title` e `description` próprios |

## Regras para novas páginas

1. Sempre preencher `title` e `description` no front matter (descrição com até cerca de 160 caracteres).
2. Se a descrição tiver `:`, colocar entre aspas (senão o YAML quebra o build).
3. Usar `permalink` com barra no final, por exemplo `/recursos/`.
4. Um único `<h1>` por página.
5. Imagens com `alt` descritivo.

## Google Search Console

Propriedade informada: `sc-domain:meupms.com.br` (propriedade de **domínio**).

- Propriedade de domínio é verificada por **registro TXT no DNS** do provedor do domínio, não por arquivo ou meta tag no site. Nada a fazer neste repositório para essa verificação.
- Depois de verificada, enviar o sitemap em *Sitemaps*: `https://<domínio-do-site>/sitemap.xml`.
- Se preferir uma propriedade de **prefixo de URL**, o Google fornece uma meta tag. Descomente `webmaster_verifications` no `_config.yml` e coloque o código; o `jekyll-seo-tag` insere a meta tag sozinho.

## Desempenho

Veja [DESEMPENHO.md](DESEMPENHO.md): todo ajuste deve ser testado no PageSpeed Insights e não pode piorar as notas.

## Pendente

- [ ] **Domínio próprio:** hoje `url` no `_config.yml` é `https://meupms.github.io`. Para o site responder em `meupms.com.br`: criar o arquivo `CNAME` na raiz com `meupms.com.br`, apontar o DNS para o GitHub Pages, ativar o domínio em Settings > Pages e trocar `url` no `_config.yml`. Isso muda canonical, Open Graph e sitemap.
- [ ] Verificar o domínio no Search Console (TXT no DNS) e enviar o sitemap.
- [ ] Conferir a indexação com a inspeção de URL do Search Console após a publicação.
- [ ] Quando houver clientes, depoimentos, preços e capturas de tela reais, incluí-los (ajudam em conteúdo e dados estruturados).
- [ ] Considerar um blog ou páginas de conteúdo sobre gestão hoteleira para tráfego orgânico.

## Como validar

```
bundle exec jekyll build
```

Conferir em `_site/index.html`: `<title>`, `meta name="description"`, `link rel="canonical"`, `og:image` e o bloco `application/ld+json`. Depois de publicar, testar com o Teste de Resultados Avançados do Google e a Inspeção de URL do Search Console.
