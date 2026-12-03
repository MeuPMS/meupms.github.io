---
layout: default
title: Features
permalink: /en/features/
description: "MeuPMS modules: reservations, occupancy map, rates, finance, guests and integrations."
alt_url: /recursos/
---

<section class="hero">
  <h1>Features</h1>
  <p>Everything MeuPMS offers to run your hotel.</p>
</section>

<section class="feature-row reveal">
  <div class="fr-img"><img src="{{ '/assets/img/ilustracao-painel.svg' | relative_url }}" width="640" height="400" loading="lazy" alt="Daily dashboard with check-ins and check-outs"></div>
  <div><h2>Reservations and daily dashboard</h2><p>See at a glance who arrives and who leaves today, and create or edit reservations in a few clicks.</p><ul><li>Dashboard with check-ins and check-outs</li><li>List, create and edit reservations</li><li>Availability lookup</li></ul></div>
</section>

<section class="feature-row rev reveal">
  <div class="fr-img"><img src="{{ '/assets/img/hero-mapa.svg' | relative_url }}" width="640" height="400" loading="lazy" alt="Occupancy calendar"></div>
  <div><h2>Occupancy map</h2><p>The calendar shows the occupancy of each room and the status of each reservation.</p><ul><li>Calendar by room</li><li>Rooms, beds and units management</li></ul></div>
</section>

<section class="feature-row reveal">
  <div class="fr-img"><img src="{{ '/assets/img/ilustracao-tarifas.svg' | relative_url }}" width="640" height="400" loading="lazy" alt="Rate table by period"></div>
  <div><h2>Rates</h2><p>Control prices and sales rules by period, with restrictions.</p><ul><li>Rate tables</li><li>Restrictions by period</li></ul></div>
</section>

<section class="feature-row rev reveal">
  <div class="fr-img"><img src="{{ '/assets/img/ilustracao-financeiro.svg' | relative_url }}" width="640" height="400" loading="lazy" alt="Payments and PIX"></div>
  <div><h2>Finance</h2><p>Payments and charges integrated with the reservation.</p><ul><li>PIX via Sicoob</li><li>PagSeguro</li><li>Payment methods, fees and receivables</li><li>NFS-e (Brazilian service invoice)</li></ul></div>
</section>

<section class="feature-row reveal">
  <div class="fr-img"><img src="{{ '/assets/img/ilustracao-avaliacoes.svg' | relative_url }}" width="640" height="400" loading="lazy" alt="Guest reviews"></div>
  <div><h2>Guests and reviews</h2><p>Guest records and tracking of what guests say about their stay.</p><ul><li>Guest and responsible-person records</li><li>Reviews</li></ul></div>
</section>

<h2 class="section-title">And also</h2>
<div class="grid">
  <div class="card reveal"><span class="icon-box">{% include icon.html name="plug" %}</span><h3>Integrations</h3><p>FNRH (Brazilian national guest registration), CNPJ and postal code lookup, and a versioned REST API.</p></div>
  <div class="card reveal" style="--d:120ms"><span class="icon-box">{% include icon.html name="shield" %}</span><h3>Access and roles</h3><p>Login with access roles and system settings.</p></div>
</div>

{% include cta.html %}
