# Decisões e histórico

Registro do que foi decidido ao longo da construção do site (dezembro de 2026).

## Estrutura e tecnologia
- Site em **Jekyll** no GitHub Pages (o repositório `MeuPMS/meupms.github.io` é um site de organização). Antes era um `index.html` estático.
- Sem frameworks e sem fontes ou scripts de terceiros, por desempenho.
- Domínio `meupms.com.br` ativo (arquivo `CNAME` criado pelo GitHub) e **HTTPS obrigatório ligado** (o navegador mostrava "Não seguro" porque a opção estava desligada, apesar do certificado aprovado).

## Conteúdo
- Só descrever o que o MeuPMS realmente tem (levantado no código do repositório `MeuPMS`): reservas, mapa de ocupação, tarifas, financeiro (PIX Sicoob, PagSeguro, NFS-e), hóspedes e avaliações, FNRH e API REST.
- Não citar a integração Foco Multimídia (descontinuada), "canais de venda" nem "comunicação via WhatsApp" como módulos (não confirmados no código).
- **O site não cita nem linka o GitHub** (pedido do dono: ninguém deve ter acesso; o repositório do sistema é privado). Também foram removidos da página Sobre o texto "criado por Fabio" e a seção Tecnologia.
- Página do Hotel dos Nobres com capturas reais do site público do hotel (`hoteldosnobres.tur.br`); as fotos não existem no repositório do hotel, vêm do banco de dados.
- Planos: **Gratuito** (pode conter anúncios) e **Fundador, R$ 100/mês**.
- Contato: formulário que **abre o WhatsApp** com a mensagem pronta, para `(35) 99114-9225`. Escolhido por ser um site estático e não haver um e-mail do site; nada passa por serviço de terceiros. Alternativa futura: serviço de formulário (ex.: Formspree) quando houver um e-mail do site.
- Versão em inglês em `/en/` (ver [IDIOMAS.md](IDIOMAS.md)).

## Visual
- Tema escuro inicial em azul-marinho (`#0f172a`), depois trocado por **quase-preto neutro** (`#0a0a0b`) a pedido. Tema claro criado; o usuário escolhe claro, escuro ou sistema.
- Logo: o "Meu" em vermelho do Hotel dos Nobres (`#e23236`) e "PMS" branco/preto conforme o tema. Ícone: **notebook com campainha de balcão de hotel**, versão simples ("P" na prancha de propostas), em vista frontal. Foram descartadas as opções com telhado, mapa de ocupação, chave de quarto, notebook em 3/4 (ficou "torto") e notebook detalhado (complexo demais).
- O título "MeuPMS" da home foi trocado por uma chamada de texto ("Gestão do seu hotel, simples e completa"); o ícone foi removido dos títulos (o logo fica no cabeçalho e no rodapé).
- Banner de cookies no estilo de referência fornecido pelo dono.
- Rodapé refeito em colunas.
- Menu mobile: cabeçalho enxuto (logo + hambúrguer) com painel que reúne links, idioma e tema.
- Ilustrações do sistema desenhadas em SVG (não são capturas reais).
- Referências de layout: Hospedin, Simples Hotel, FastHotel e Foco Tecnologia (hero com CTA, módulos com imagem, FAQ, "o que é PMS", passos). Não foram copiados números, preços nem depoimentos.

## Qualidade
- Regra permanente: testar no PageSpeed/Lighthouse e não piorar as notas.
- Aprendizado: os testes iniciais rodavam só no tema escuro. O PageSpeed (tema claro) acusou **contraste insuficiente** (azul `#0284c7` sobre branco = 4,10:1). O azul do tema claro passou a `#0369a1` e o roxo a `#4f46e5`. Agora o script mede os dois temas.
- Outras correções feitas por medição: ordem dos títulos (h1 → h2 → h3), imagens com `width`/`height` e `fetchpriority`, contraste do selo "Plano fundador" (vermelho mais escuro `#c4202a`).
