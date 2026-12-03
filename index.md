---
layout: default
title: MeuPMS — Sistema de gestão hoteleira
---

<section class="hero">
  <h1>Meu<span>PMS</span></h1>
  <p>Sistema de gestão hoteleira simples e completo para pequenos e médios hotéis e pousadas.</p>
  <p class="actions"><a class="btn" href="{{ '/recursos/' | relative_url }}">Conheça os recursos</a></p>
</section>

## Do balcão ao financeiro, em um só lugar

O MeuPMS automatiza a rotina da hospedagem: menos erros operacionais, menos tarefas repetitivas, mais controle financeiro e uma melhor experiência para o hóspede.

<div class="grid">
{% for f in site.data.features %}
  <div class="card"><h3>{{ f.title }}</h3><p>{{ f.summary }}</p></div>
{% endfor %}
</div>

## Em produção no Hotel dos Nobres

O MeuPMS nasceu da operação real do [Hotel dos Nobres]({{ '/hotel-dos-nobres/' | relative_url }}), no centro de Poços de Caldas (MG), e evolui a partir dela.

{% include cta.html %}
