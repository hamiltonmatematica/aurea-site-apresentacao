// Pixel da Meta (arquivo externo: a política de segurança do site não permite script inline).
// PageView em toda página; Contact ao clicar em WhatsApp; InitiateCheckout ao clicar em "Matricular agora".
import { site } from './data.mjs';

const id = site.metaPixel;
if (id && /^\d+$/.test(id) && !window.fbq) {
  const fbq = window.fbq = function () { fbq.callMethod ? fbq.callMethod.apply(fbq, arguments) : fbq.queue.push(arguments); };
  window._fbq = fbq; fbq.push = fbq; fbq.loaded = true; fbq.version = '2.0'; fbq.queue = [];
  const script = document.createElement('script');
  script.async = true; script.src = 'https://connect.facebook.net/en_US/fbevents.js';
  document.head.append(script);
  fbq('init', id);
  fbq('track', 'PageView');

  document.addEventListener('click', event => {
    const link = event.target.closest?.('a[href]');
    if (!link) return;
    const href = link.href;
    if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) fbq('track', 'Contact', { content_name: link.textContent.trim().slice(0, 80) });
    else if (site.checkout && href.startsWith(site.checkout)) fbq('track', 'InitiateCheckout', { content_ids: [new URL(href).pathname.split('/').pop()], content_type: 'product', currency: 'BRL' });
  }, { capture: true });
}
