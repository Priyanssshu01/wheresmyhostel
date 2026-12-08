/**
 * Cloudflare Pages Functions + D1 sync service.
 * Automatically checks `/api/health` on startup:
 * - When deployed on Cloudflare Pages with D1 (`DB` binding), all reads/writes sync live across devices and Admin Portal.
 * - When running locally without Wrangler/D1, falls back cleanly to browser localStorage persistence.
 */

async function requestJson(url, options = {}) {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

export async function checkCloudflareSyncHealth() {
  try {
    const res = await fetch('./api/health', { cache: 'no-store' });
    if (!res.ok) return false;
    const data = await res.json();
    return Boolean(data?.ok && data?.provider === 'cloudflare-d1');
  } catch {
    return false;
  }
}

export async function fetchSyncedState({ scope = 'public', userId = '' } = {}) {
  const params = new URLSearchParams({ scope });
  if (userId) params.set('userId', userId);
  return requestJson(`./api/state?${params.toString()}`);
}

export async function cloudAuth(payload) {
  return requestJson('./api/auth', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function cloudKycAction(payload) {
  return requestJson('./api/kyc', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function cloudHostelAction(payload) {
  return requestJson('./api/hostels', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function cloudInteractionAction(payload) {
  return requestJson('./api/interactions', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}
