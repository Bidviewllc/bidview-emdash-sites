import { defineMiddleware } from 'astro:middleware';
import { getCanonicalRedirect } from './lib/canonicalRedirect';

export const onRequest = defineMiddleware(async (context, next) => {
  const redirect = getCanonicalRedirect(context.request);
  if (redirect) return redirect;

  const response = await next();
  const out = new Response(response.body, response);
  if (!out.headers.has('X-Content-Type-Options')) {
    out.headers.set('X-Content-Type-Options', 'nosniff');
  }
  if (!out.headers.has('X-Frame-Options')) {
    out.headers.set('X-Frame-Options', 'SAMEORIGIN');
  }
  if (!out.headers.has('Referrer-Policy')) {
    out.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  }
  return out;
});
