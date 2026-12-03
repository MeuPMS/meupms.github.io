---
layout: default
title: Recursos
permalink: /recursos/
description: "Módulos do MeuPMS: reservas, mapa de ocupação, tarifas, financeiro, hóspedes e integrações."
---

<section class="hero">
  <h1>Recursos</h1>
  <p>Tudo o que o MeuPMS oferece para a gestão do seu hotel.</p>
</section>

<div class="grid">
{% for f in site.data.features %}
  <div class="card">
    <span class="icon-box">{% include icon.html name=f.icon %}</span>
    <h3>{{ f.title }}</h3>
    <p>{{ f.summary }}</p>
    <ul>{% for i in f.items %}<li>{{ i }}</li>{% endfor %}</ul>
  </div>
{% endfor %}
</div>

{% include cta.html %}
