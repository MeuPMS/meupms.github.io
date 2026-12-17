---
layout: default
title: Hotel management system (PMS)
permalink: /en/
description: "MeuPMS is a hotel management system (PMS) for hotels and guesthouses: reservations, occupancy map, rates and finance in one place."
alt_url: /
redirect_from:
  - /en/about/
---

<section class="hero hero-split">
  <div class="hero-text">
    <span class="badge">Hotel management system</span>
    <h1>Run your hotel, <span>simple and complete</span></h1>
    <p>Reservations, occupancy map, rates and finance in one place, for small and mid-sized hotels and guesthouses.</p>
    <p class="actions">
      <a class="btn" href="{{ '/en/features/' | relative_url }}">Explore the features</a>
      <a class="btn btn-outline" href="{{ '/en/contact/' | relative_url }}">Contact us</a>
    </p>
  </div>
  <img class="hero-img" src="{{ '/assets/img/hero-mapa.svg' | relative_url }}" width="640" height="400" fetchpriority="high" alt="MeuPMS occupancy map">
</section>

<section class="benefits">
  <div class="benefit">{% include icon.html name="shield" %}<h2 class="bt">Fewer mistakes</h2><p>Standardized, double-checked operations.</p></div>
  <div class="benefit">{% include icon.html name="bolt" %}<h2 class="bt">Automation</h2><p>Less repetitive work.</p></div>
  <div class="benefit">{% include icon.html name="wallet" %}<h2 class="bt">Financial control</h2><p>Payments tied to each reservation.</p></div>
  <div class="benefit">{% include icon.html name="star" %}<h2 class="bt">Better experience</h2><p>Happier, better-served guests.</p></div>
</section>

<h2 class="section-title">What MeuPMS does</h2>

<div class="grid">
{% for f in site.data.features_en %}
  <div class="card reveal" style="--d:{{ forloop.index0 | times: 80 }}ms"><span class="icon-box">{% include icon.html name=f.icon %}</span><h3>{{ f.title }}</h3><p>{{ f.summary }}</p></div>
{% endfor %}
</div>

{% include integrations.html %}

<section class="showcase">
  <img class="shot" src="{{ '/assets/img/hotel-site-home.webp' | relative_url }}" width="1100" height="526" loading="lazy" alt="Hotel dos Nobres website">
  <div>
    <h2>In production at Hotel dos Nobres</h2>
    <p>MeuPMS was born from the real operation of Hotel dos Nobres, in downtown Poços de Caldas, Brazil, and keeps evolving from it.</p>
    <p><a class="btn btn-outline" href="{{ '/en/cases/' | relative_url }}">See the case</a></p>
  </div>
</section>

<h2 class="section-title">See the system</h2>
<div class="gallery">
  <figure class="reveal"><img src="{{ '/assets/img/ilustracao-painel.svg' | relative_url }}" width="640" height="400" loading="lazy" alt="Daily dashboard"><figcaption>Daily dashboard</figcaption></figure>
  <figure class="reveal" style="--d:120ms"><img src="{{ '/assets/img/ilustracao-financeiro.svg' | relative_url }}" width="640" height="400" loading="lazy" alt="Finance"><figcaption>Finance</figcaption></figure>
  <figure class="reveal" style="--d:240ms"><img src="{{ '/assets/img/ilustracao-tarifas.svg' | relative_url }}" width="640" height="400" loading="lazy" alt="Rates"><figcaption>Rates</figcaption></figure>
</div>

<h2 class="section-title">Plans</h2>
{% include plans.html %}

<h2 class="section-title">What is a PMS?</h2>
<p class="lead" style="margin:0 auto 12px;text-align:center">A PMS (Property Management System) is hotel management software: it brings reservations, occupancy, rates, guests and finance for hotels and guesthouses together in one place, instead of spreadsheets and scattered records.</p>

<h2 class="section-title">How to get started</h2>
<div class="steps">
  <div class="step"><h3>Talk to us</h3><p>Tell us about your operation via WhatsApp or e-mail.</p></div>
  <div class="step"><h3>Set up rooms and rates</h3><p>Rooms, beds, units and your hotel's rate table.</p></div>
  <div class="step"><h3>Manage reservations</h3><p>Track occupancy, check-ins and payments.</p></div>
</div>

<h2 class="section-title">Frequently asked questions</h2>
<div class="faq">
  <details><summary>Who is MeuPMS for?</summary><p>Small and mid-sized hotels and guesthouses that want to organize reservations, occupancy and finance.</p></details>
  <details><summary>How do I talk to the team?</summary><p>Through the <a href="{{ '/en/contact/' | relative_url }}">contact page</a>, by WhatsApp or e-mail.</p></details>
</div>

{% include cta.html %}
