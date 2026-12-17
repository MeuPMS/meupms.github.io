---
layout: default
description: "MeuPMS é um sistema de gestão hoteleira (PMS) para hotéis e pousadas: reservas, mapa de ocupação, tarifas e financeiro em um só lugar."
alt_url: /en/
redirect_from:
  - /sobre/
---

<section class="hero hero-split">
  <div class="hero-text">
    <span class="badge">Sistema de gestão hoteleira</span>
    <h1>Gestão do seu hotel, <span>simples e completa</span></h1>
    <p>Reservas, mapa de ocupação, tarifas e financeiro em um só lugar, para pequenos e médios hotéis e pousadas.</p>
    <p class="actions">
      <a class="btn" href="{{ '/recursos/' | relative_url }}">Conheça os recursos</a>
      <a class="btn btn-outline" href="{{ '/contato/' | relative_url }}">Fale conosco</a>
    </p>
  </div>
  <img class="hero-img" src="{{ '/assets/img/hero-mapa.svg' | relative_url }}" width="640" height="400" fetchpriority="high" alt="Mapa de ocupação do MeuPMS">
</section>

<section class="benefits">
  <div class="benefit">{% include icon.html name="shield" %}<h2 class="bt">Menos erros</h2><p>Operação padronizada e conferida.</p></div>
  <div class="benefit">{% include icon.html name="bolt" %}<h2 class="bt">Automação</h2><p>Menos tarefas repetitivas.</p></div>
  <div class="benefit">{% include icon.html name="wallet" %}<h2 class="bt">Controle financeiro</h2><p>Recebimentos ligados à reserva.</p></div>
  <div class="benefit">{% include icon.html name="star" %}<h2 class="bt">Melhor experiência</h2><p>Hóspedes mais bem atendidos.</p></div>
</section>

<h2 class="section-title">O que o MeuPMS faz</h2>

<div class="grid">
{% for f in site.data.features %}
  <div class="card reveal" style="--d:{{ forloop.index0 | times: 80 }}ms"><span class="icon-box">{% include icon.html name=f.icon %}</span><h3>{{ f.title }}</h3><p>{{ f.summary }}</p></div>
{% endfor %}
</div>

{% include integrations.html %}

<section class="showcase">
  <img class="shot" src="{{ '/assets/img/hotel-site-home.webp' | relative_url }}" width="1100" height="526" loading="lazy" alt="Site do Hotel dos Nobres">
  <div>
    <h2>Em produção no Hotel dos Nobres</h2>
    <p>O MeuPMS nasceu da operação real do Hotel dos Nobres, no centro de Poços de Caldas (MG), e evolui a partir dela.</p>
    <p><a class="btn btn-outline" href="{{ '/casos/' | relative_url }}">Ver o caso</a></p>
  </div>
</section>

<h2 class="section-title">Veja o sistema</h2>
<div class="gallery">
  <figure class="reveal"><img src="{{ '/assets/img/ilustracao-painel.svg' | relative_url }}" width="640" height="400" loading="lazy" alt="Painel do dia"><figcaption>Painel do dia</figcaption></figure>
  <figure class="reveal" style="--d:120ms"><img src="{{ '/assets/img/ilustracao-financeiro.svg' | relative_url }}" width="640" height="400" loading="lazy" alt="Financeiro"><figcaption>Financeiro</figcaption></figure>
  <figure class="reveal" style="--d:240ms"><img src="{{ '/assets/img/ilustracao-tarifas.svg' | relative_url }}" width="640" height="400" loading="lazy" alt="Tarifas"><figcaption>Tarifas</figcaption></figure>
</div>

<h2 class="section-title">Planos</h2>
{% include plans.html %}

<h2 class="section-title">O que é um PMS?</h2>
<p class="lead" style="margin:0 auto 12px;text-align:center">PMS (Property Management System) é o sistema de gestão hoteleira: reúne reservas, ocupação, tarifas, hóspedes e financeiro de hotéis e pousadas em um só lugar, no lugar de planilhas e controles soltos.</p>

<h2 class="section-title">Como começar</h2>
<div class="steps">
  <div class="step"><h3>Fale conosco</h3><p>Conte como é a sua operação pelo WhatsApp ou e-mail.</p></div>
  <div class="step"><h3>Cadastre acomodações e tarifas</h3><p>Quartos, camas, unidades e tarifário do seu hotel.</p></div>
  <div class="step"><h3>Gerencie as reservas</h3><p>Acompanhe ocupação, check-ins e recebimentos.</p></div>
</div>

<h2 class="section-title">Perguntas frequentes</h2>
<div class="faq">
  <details><summary>Para quem o MeuPMS é indicado?</summary><p>Para pequenos e médios hotéis e pousadas que querem organizar reservas, ocupação e financeiro.</p></details>
  <details><summary>Como falo com a equipe?</summary><p>Pela página de <a href="{{ '/contato/' | relative_url }}">contato</a>, por WhatsApp ou e-mail.</p></details>
</div>

{% include cta.html %}
