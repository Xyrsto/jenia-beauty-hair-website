import { CONTENT } from '../src/content.js';

// Sends visitors to WhatsApp without the number being in the code or the page.
// WHATSAPP is a secret set in the Cloudflare dashboard (digits, with country code).
export default {
  fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== '/whatsapp') return env.ASSETS.fetch(request);

    const number = (env.WHATSAPP ?? '').replace(/\D/g, '');
    if (!number) return new Response('WhatsApp indisponível de momento. / WhatsApp is unavailable right now.', {
      status: 503,
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });

    const { message } = CONTENT[url.searchParams.get('lang') === 'en' ? 'en' : 'pt'].contact;
    return new Response(null, {
      status: 302,
      headers: {
        Location: `https://wa.me/${number}?text=${encodeURIComponent(message)}`,
        'Cache-Control': 'no-store',
        'X-Robots-Tag': 'noindex, nofollow',
      },
    });
  },
};
