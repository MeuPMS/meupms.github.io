# Documentação do site MeuPMS

Site institucional do MeuPMS (sistema de gestão hoteleira), feito com Jekyll e publicado pelo GitHub Pages em **https://meupms.com.br** (português) e **https://meupms.com.br/en/** (inglês).

A pasta `docs/` não é publicada no site (está em `exclude` no `_config.yml`).

| Documento | Conteúdo |
|---|---|
| [SITE.md](SITE.md) | Como o site é montado: estrutura, páginas, dados, tema claro/escuro, cookies, formulário, animações, publicação |
| [IDIOMAS.md](IDIOMAS.md) | Versão em inglês (`/en/`): como funciona e como manter as duas línguas |
| [SEO.md](SEO.md) | SEO, Google Search Console, domínio e HTTPS |
| [DESEMPENHO.md](DESEMPENHO.md) | Regra de testar no PageSpeed, metas, script de medição, histórico |
| [MARCA.md](MARCA.md) | Logo, cores e regras de uso |
| [PRECOS.md](PRECOS.md) | Planos e preços |
| [IMAGENS.md](IMAGENS.md) | Origem e regras das imagens |
| [DECISOES.md](DECISOES.md) | Histórico das decisões tomadas e do que foi descartado |
| [PENDENCIAS.md](PENDENCIAS.md) | O que ainda falta fazer |
| `logos/` | Propostas de logo (SVG), incluindo as descartadas |

## Regras de trabalho (sempre)
1. Toda mudança é testada com `bash scripts/medir-desempenho.sh` (tema escuro **e** claro, português e inglês) e **nunca pode piorar as notas** (ver [DESEMPENHO.md](DESEMPENHO.md)).
2. Atualizar a documentação a cada mudança relevante.
3. O site **não cita nem linka o GitHub** (o repositório do sistema é privado).
4. Pode comitar e subir na `main` sem pedir confirmação (autorizado pelo dono). Se o remoto tiver avançado, fazer `git pull --rebase` antes do push.
5. Qualquer texto novo precisa existir em português **e** em inglês.
