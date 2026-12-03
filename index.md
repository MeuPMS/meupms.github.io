---
layout: default
title: MeuPMS — Sistema de gestão hoteleira
---

<section class="hero hero-split">
  <div class="hero-text">
    <span class="badge">Sistema de gestão hoteleira</span>
    <h1>Meu<span>PMS</span></h1>
    <p>Simples e completo para pequenos e médios hotéis e pousadas. Do balcão ao financeiro, tudo em um só lugar.</p>
    <p class="actions">
      <a class="btn" href="{{ '/recursos/' | relative_url }}">Conheça os recursos</a>
      <a class="btn btn-outline" href="{{ '/contato/' | relative_url }}">Fale conosco</a>
    </p>
  </div>
  <img class="hero-img" src="{{ '/assets/img/hero-mapa.svg' | relative_url }}" alt="Mapa de ocupação do MeuPMS">
</section>

<section class="benefits">
  <div class="benefit">{% include icon.html name="shield" %}<h3>Menos erros</h3><p>Operação padronizada e conferida.</p></div>
  <div class="benefit">{% include icon.html name="bolt" %}<h3>Automação</h3><p>Menos tarefas repetitivas.</p></div>
  <div class="benefit">{% include icon.html name="wallet" %}<h3>Controle financeiro</h3><p>Recebimentos ligados à reserva.</p></div>
  <div class="benefit">{% include icon.html name="star" %}<h3>Melhor experiência</h3><p>Hóspedes mais bem atendidos.</p></div>
</section>

<h2 class="section-title">O que o MeuPMS faz</h2>

<div class="grid">
{% for f in site.data.features %}
  <div class="card"><span class="icon-box">{% include icon.html name=f.icon %}</span><h3>{{ f.title }}</h3><p>{{ f.summary }}</p></div>
{% endfor %}
</div>

<section class="showcase">
  <img src="{{ '/assets/img/hotel.svg' | relative_url }}" alt="Ilustração de um hotel">
  <div>
    <h2>Em produção no Hotel dos Nobres</h2>
    <p>O MeuPMS nasceu da operação real do Hotel dos Nobres, no centro de Poços de Caldas (MG), e evolui a partir dela.</p>
    <p><a class="btn btn-outline" href="{{ '/hotel-dos-nobres/' | relative_url }}">Ver o caso</a></p>
  </div>
</section>

{% include cta.html %}
