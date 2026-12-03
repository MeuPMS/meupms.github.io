# Planos e preços

Os planos ficam em `_data/pricing.yml` (português) e `_data/pricing_en.yml` (inglês) e aparecem na home e em `/planos/` (`/en/plans/`), pelo include `_includes/plans.html`.

| Plano | Preço | Observação |
|---|---|---|
| Gratuito (Free) | R$ 0 | Pode conter anúncios |
| Fundador (Founder) | **R$ 100 por mês** | Plano para os primeiros clientes |

- Para mudar valores, textos ou itens, edite os dois arquivos (pt e en). Para esconder o "/mês", deixe `period: ""`.
- Os botões dos planos levam à página de contato; o assunto do formulário tem as opções "plano gratuito" e "ser fundador".
- Pendências: definir o que cada plano inclui (as listas são mínimas) e se o plano fundador tem limite de vagas ou prazo.
