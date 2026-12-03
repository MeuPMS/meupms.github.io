# Idiomas (português e inglês)

- Português é o idioma principal (raiz `/`). Inglês fica em `/en/`.
- Páginas em inglês vivem na pasta `en/`. O `_config.yml` define, por `defaults`, `lang: en` e `locale: en_US` para tudo em `en/`.
- O layout lê `page.lang` (padrão `pt`) e usa `site.data.t[lang]` (`_data/t.yml`) para os textos de interface: menu, rodapé, banner de cookies, chamada de contato e links internos (`u_home`, `u_features` etc.).
- Conteúdo variável por idioma: `features.yml` / `features_en.yml` e `pricing.yml` / `pricing_en.yml`. Os includes `plans.html` e as páginas escolhem o arquivo pelo idioma.
- **SEO internacional**: cada página tem `alt_url` no front matter, apontando para a versão no outro idioma. O layout gera `<link rel="alternate" hreflang="pt-BR">`, `hreflang="en"` e `x-default` (português). O seletor PT/EN no menu também usa `alt_url`. `og:locale` sai como `pt_BR` ou `en_US`.
- O sitemap inclui as páginas em inglês automaticamente.
- A página 404 existe só em português (limitação do GitHub Pages: uma única 404).
- Valores em reais (R$) são mantidos no inglês, com a observação "Prices in Brazilian reais (BRL)" no plano fundador.

## Ao criar ou alterar uma página
1. Criar/alterar as duas versões (`xxx.md` e `en/xxx.md`).
2. Preencher `alt_url` nas duas, apontando uma para a outra.
3. Textos de interface novos entram em `_data/t.yml` nos dois idiomas.
4. Rodar `bash scripts/medir-desempenho.sh` (inclui as páginas `/en/`).
