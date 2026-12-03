---
layout: default
title: Contato
permalink: /contato/
alt_url: /en/contact/
description: "Fale com a equipe do MeuPMS pelo formulário ou pelo WhatsApp (35) 99114-9225."
---

<section class="hero">
  <h1>Fale com a gente</h1>
  <p>Tire dúvidas ou peça uma apresentação do sistema. Respondemos pelo WhatsApp.</p>
</section>

<div class="contact-grid">
  <form class="contact-form reveal" id="contact-form" data-wa="{{ site.data.site.whatsapp }}" data-intro="Olá! Vim pelo site do MeuPMS." data-l-name="Nome" data-l-hotel="Hotel/pousada" data-l-phone="Telefone" data-l-subject="Assunto" novalidate>
    <label for="cf-nome">Seu nome</label>
    <input id="cf-nome" name="nome" type="text" autocomplete="name" required>

    <label for="cf-hotel">Nome do hotel ou pousada</label>
    <input id="cf-hotel" name="hotel" type="text" autocomplete="organization">

    <label for="cf-fone">Telefone com DDD</label>
    <input id="cf-fone" name="fone" type="tel" inputmode="tel" autocomplete="tel" placeholder="(35) 99999-9999" required>

    <label for="cf-assunto">Assunto</label>
    <select id="cf-assunto" name="assunto">
      <option>Quero uma apresentação do sistema</option>
      <option>Quero o plano gratuito</option>
      <option>Quero ser fundador (R$ 100/mês)</option>
      <option>Outro assunto</option>
    </select>

    <label for="cf-msg">Mensagem</label>
    <textarea id="cf-msg" name="msg" rows="4"></textarea>

    <p class="form-error" id="cf-erro" role="alert" hidden>Preencha seu nome e telefone.</p>
    <button class="btn" type="submit">{% include icon.html name="whatsapp" %} Enviar pelo WhatsApp</button>
    <p class="form-note">Ao enviar, abrimos o WhatsApp com a sua mensagem pronta. Nada é guardado neste site. Veja a <a href="{{ '/privacidade/' | relative_url }}">política de privacidade</a>.</p>
  </form>

  <aside class="contact-side">
    <a class="contact-card reveal" style="--d:100ms" href="https://wa.me/{{ site.data.site.whatsapp }}?text=Ol%C3%A1%2C%20quero%20conhecer%20o%20MeuPMS">
      <span class="icon-box">{% include icon.html name="whatsapp" %}</span>
      <span><strong>WhatsApp</strong><br>{{ site.data.site.phone_display }}</span>
    </a>
    <a class="contact-card reveal" style="--d:200ms" href="tel:+{{ site.data.site.whatsapp }}">
      <span class="icon-box">{% include icon.html name="phone" %}</span>
      <span><strong>Telefone</strong><br>{{ site.data.site.phone_display }}</span>
    </a>
    {% if site.data.site.email != "" %}
    <a class="contact-card reveal" style="--d:300ms" href="mailto:{{ site.data.site.email }}">
      <span class="icon-box">{% include icon.html name="mail" %}</span>
      <span><strong>E-mail</strong><br>{{ site.data.site.email }}</span>
    </a>
    {% endif %}
  </aside>
</div>
