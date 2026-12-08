import { jsonResponse } from './_utils';

export async function onRequestGet({ env }) {
  const hasD1 = Boolean(env && env.DB);
  if (!hasD1) {
    return jsonResponse({ ok: false, provider: 'local', message: 'Cloudflare D1 binding not configured.' }, 200);
  }
  try {
    await env.DB.prepare('SELECT 1').first();
    return jsonResponse({ ok: true, provider: 'cloudflare-d1' }, 200);
  } catch (err) {
    return jsonResponse({ ok: false, provider: 'error', message: err.message }, 500);
  }
}
