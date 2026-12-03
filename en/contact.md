---
layout: default
title: Contact
permalink: /en/contact/
description: "Talk to the MeuPMS team through the form or WhatsApp (35) 99114-9225."
alt_url: /contato/
---

<section class="hero">
  <h1>Talk to us</h1>
  <p>Ask questions or request a demo of the system. We reply on WhatsApp.</p>
</section>

<div class="contact-grid">
  <form class="contact-form reveal" id="contact-form" data-wa="{{ site.data.site.whatsapp }}" data-intro="Hello! I came from the MeuPMS website." data-l-name="Name" data-l-hotel="Hotel/guesthouse" data-l-phone="Phone" data-l-subject="Subject" novalidate>
    <label for="cf-nome">Your name</label>
    <input id="cf-nome" name="nome" type="text" autocomplete="name" required>

    <label for="cf-hotel">Hotel or guesthouse name</label>
    <input id="cf-hotel" name="hotel" type="text" autocomplete="organization">

    <label for="cf-fone">Phone with area code</label>
    <input id="cf-fone" name="fone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+55 35 99999-9999" required>

    <label for="cf-assunto">Subject</label>
    <select id="cf-assunto" name="assunto">
      <option>I would like a demo of the system</option>
      <option>I want the free plan</option>
      <option>I want to be a founder (R$ 100/month)</option>
      <option>Other subject</option>
    </select>

    <label for="cf-msg">Message</label>
    <textarea id="cf-msg" name="msg" rows="4"></textarea>

    <p class="form-error" id="cf-erro" role="alert" hidden>Please fill in your name and phone.</p>
    <button class="btn" type="submit">{% include icon.html name="whatsapp" %} Send via WhatsApp</button>
    <p class="form-note">When you send, we open WhatsApp with your message ready. Nothing is stored on this site. See the <a href="{{ '/en/privacy/' | relative_url }}">privacy policy</a>.</p>
  </form>

  <aside class="contact-side">
    <a class="contact-card reveal" style="--d:100ms" href="https://wa.me/{{ site.data.site.whatsapp }}?text=Hello%2C%20I%20would%20like%20to%20know%20MeuPMS">
      <span class="icon-box">{% include icon.html name="whatsapp" %}</span>
      <span><strong>WhatsApp</strong><br>{{ site.data.site.phone_display }}</span>
    </a>
    <a class="contact-card reveal" style="--d:200ms" href="tel:+{{ site.data.site.whatsapp }}">
      <span class="icon-box">{% include icon.html name="phone" %}</span>
      <span><strong>Phone</strong><br>{{ site.data.site.phone_display }}</span>
    </a>
    {% if site.data.site.email != "" %}
    <a class="contact-card reveal" style="--d:300ms" href="mailto:{{ site.data.site.email }}">
      <span class="icon-box">{% include icon.html name="mail" %}</span>
      <span><strong>E-mail</strong><br>{{ site.data.site.email }}</span>
    </a>
    {% endif %}
  </aside>
</div>
