# Como o site funciona

## Stack
- **Jekyll** (versão do `github-pages`), sem tema remoto: layout próprio.
- **Sem frameworks**: um CSS (`_includes/style.css`, embutido no `<head>` de cada página para não bloquear a renderização) e um JS pequeno (`assets/js/main.js`).
- Plugins: `jekyll-seo-tag` e `jekyll-sitemap`.
- Publicação: GitHub Pages, "Deploy from branch: main", repositório `MeuPMS/meupms.github.io`. Domínio próprio `meupms.com.br` (arquivo `CNAME`) com HTTPS obrigatório.

## Rodar localmente
```
bundle install
bundle exec jekyll serve      # http://localhost:4000
bundle exec jekyll build      # gera _site/
bash scripts/medir-desempenho.sh   # mede as páginas (ver DESEMPENHO.md)
```

## Estrutura
```
_config.yml            configuração (título, plugins, defaults de idioma, exclude)
_layouts/default.html  layout único (head, SEO, hreflang, JSON-LD, header, footer, scripts)
_includes/             header, footer (com banner de cookies), cta, plans, brand (logo), icon, jsonld
_data/                 site.yml (contato), t.yml (textos de interface pt/en), features*.yml, pricing*.yml
assets/css, js, img    estilos, script, imagens
en/                    páginas em inglês
docs/  scripts/        documentação e ferramentas (não publicadas)
```

## Páginas
| Português | Inglês | Arquivo |
|---|---|---|
| `/` | `/en/` | `index.md`, `en/index.md` |
| `/recursos/` | `/en/features/` | `recursos.md`, `en/features.md` |
| `/planos/` | `/en/plans/` | `planos.md`, `en/plans.md` |
| `/casos/` | `/en/cases/` | `casos.md`, `en/cases.md` (10+ hotéis e o caso do Hotel dos Nobres) |
| `/integracoes/` | `/en/integrations/` | `integracoes/index.md`, `en/integrations/index.md` (lista com filtro) |
| `/integracoes/<slug>/` | `/en/integrations/<slug>/` | gerados por `scripts/gerar-integracoes.rb`, layout `_layouts/integracao.html` |
| `/contato/` | `/en/contact/` | `contato.md`, `en/contact.md` |
| `/privacidade/` | `/en/privacy/` | `privacidade.md`, `en/privacy.md` |
| `/termos/` | `/en/terms/` | `termos.md`, `en/terms.md` |
| `/404.html` | (só em português) | `404.md` |

## Dados editáveis
- `_data/site.yml`: `whatsapp` (só dígitos com DDI, hoje `5535991149225`), `phone_display` (`(35) 99114-9225`), `email` (hoje `contato@meupms.com.br`; se ficar vazio, some das telas), `login_url` (botão Iniciar sessão) e `hotel_url`.
- `_data/features.yml` / `features_en.yml`: módulos mostrados na home e em Recursos.
- `_data/pricing.yml` / `pricing_en.yml`: planos (ver [PRECOS.md](PRECOS.md)).
- `_data/t.yml`: textos de menu, rodapé, cookies e chamada de contato, em `pt` e `en`.

## Recursos do site
- **Tema claro/escuro/sistema**: três botões no menu (monitor, sol, lua). A escolha fica no `localStorage` (`theme`). Um script no `<head>` aplica o tema antes de renderizar (sem piscar). Variáveis de cor em `:root` (claro) e `:root[data-theme="dark"]` (escuro, quase-preto `#0a0a0b`).
- **Menu mobile**: no celular o cabeçalho tem só o logo e o botão hambúrguer; links, idioma e tema ficam em um painel que abre sob o cabeçalho (fecha com Esc, clique fora ou ao escolher um link). Sem JavaScript, os links aparecem normalmente.
- **Banner de cookies**: "Você decide o que compartilha" com Aceitar todos, Recusar e Personalizar (Essenciais, Análise, Marketing). Escolha salva em `localStorage` (`cookie-consent`); reabre em "Preferências de cookies" no rodapé. Hoje o site não usa análise nem marketing (ver `privacidade.md`).
- **Formulário de contato**: nome, hotel, telefone, assunto e mensagem. Ao enviar, abre o WhatsApp (`wa.me`) com a mensagem pronta para o número de `site.yml`. Nenhum dado é guardado nem enviado a terceiros. Os rótulos da mensagem vêm de atributos `data-*` do formulário (um por idioma).
- **Animações** (só `transform` e `opacity`; desligam com `prefers-reduced-motion`): entrada ao rolar (`.reveal` + `IntersectionObserver`), imagem principal flutuando, barras do mapa de ocupação crescendo, sino do logo tocando, brilho no plano fundador, hover em cards e botões.
- **Seletor de idioma** (PT/EN) no menu, usando `alt_url` de cada página.
- **Rodapé** em colunas: logo e frase, Site, Contato (inclui WhatsApp), Legal; barra com copyright.

## Publicar
Commit e push na `main`. O GitHub Pages gera o site em 1 a 2 minutos. Status: `gh api repos/MeuPMS/meupms.github.io/pages`.

## Seção de integrações (home)
`_includes/integrations.html`, dados em `_data/integrations.yml` (chaves `pt` e `en`). Abas acessíveis (setas, Home, End) feitas em `assets/js/main.js`; sem JavaScript todos os painéis aparecem. Cada item tem `name`, `icon` (de `_includes/icon.html`), opcionalmente `logo` (de `_includes/logo.html`) ou `img` + `img_w` (imagem em `assets/img/`, altura 44 px) com `color` e `dark` (cor da marca no hover, tema claro e escuro), `note` e, se ainda não existir, `soon: true` (selo "Em breve"). Só listar sem `soon` o que o sistema realmente faz; os nomes são texto.

Logotipos de marcas (`_includes/logo.html`): caminhos SVG do Simple Icons (simpleicons.org, licença CC0), embutidos no HTML para não gerar requisições. Aparecem em cinza e ganham a cor da marca no hover. Sicoob não tem logo no Simple Icons, então o item "PIX Sicoob" usa o logo do PIX. Para adicionar uma marca: baixar `https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/<slug>.svg`, copiar o `d` do `<path>` para um novo `when` no `logo.html`. Os logotipos são marcas registradas: seguir as regras de uso de cada empresa.

NFS-e e FNRH usam os logos oficiais em imagem (`assets/img/logo-nfse.webp` e `logo-fnrh.webp`, recortados só no símbolo): NFS-e da página "Logos da NFS-e" do portal gov.br/nfse (Biblioteca > Documentação técnica); FNRH da capa do "Manual de Uso - Módulo Hóspede" do Ministério do Turismo. Ficam em cinza e coloridos no hover (filtro CSS).

Agoda (sem logo no Simple Icons) usa o SVG oficial do Wikimedia Commons (`File:Agoda_Logo_2022.svg`) em `_includes/logo-wide.html`: as bolinhas mantêm as cores da marca e o texto usa `currentColor` (cor do texto do tema), para aparecer no claro e no escuro. Item com `svg: agoda` no catálogo.

A seção tem âncora: `/#integracoes` (PT) e `/en/#integrations` (EN). Para adicionar uma aba ou item, editar o YAML nos dois idiomas.

## Integrações (catálogo, páginas e redirecionamentos)
- **Catálogo único:** `_data/integracoes.yml` (categorias, status, textos e itens com conteúdo PT/EN). Alimenta a seção da home (`_includes/integrations.html`, abas por categoria, cartões numa linha só), a lista `/integracoes/` (`_includes/integ-list.html`) e a página de cada integração (`_layouts/integracao.html`).
- **Nova integração:** adicionar o item no YAML (com `pt` e `en`) e rodar `ruby scripts/gerar-integracoes.rb`, que cria `integracoes/<slug>.md` e `en/integrations/<slug>.md`. Status `breve` mostra "Em breve" e um aviso de que está em desenvolvimento; só usar `ativo` para o que o sistema já faz.
- **Logos:** `_includes/integ-logo.html` escolhe SVG de uma cor (`logo`), SVG colorido (`svg`), imagem (`img`) ou ícone (`icon`). Coloridos na lista e nas páginas; cinza nos cartões, com cor no hover.

## Endereços antigos
Removidas as páginas Sobre e Hotel dos Nobres (o caso foi para `/casos/`). Os endereços antigos redirecionam com `jekyll-redirect-from` (plugin aceito pelo GitHub Pages): `/sobre/` → `/`, `/en/about/` → `/en/`, `/hotel-dos-nobres/` → `/casos/`, `/en/hotel/` → `/en/cases/` (campo `redirect_from` nas páginas de destino).
