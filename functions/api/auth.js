import { hashPassword, jsonResponse, mapUserRow } from './_utils';

export async function onRequestPost({ request, env }) {
  if (!env?.DB) {
    return jsonResponse({ ok: false, error: 'Cloudflare D1 database binding missing.' }, 503);
  }

  try {
    const body = await request.json();
    const { action } = body;

    if (action === 'register') {
      const { name, email, phone, password, role, college } = body;
      if (!name || !email || !phone || !password || !['student', 'owner'].includes(role)) {
        return jsonResponse({ ok: false, error: 'All required fields must be filled.' }, 400);
      }

      const normalizedEmail = email.trim().toLowerCase();
      const existing = await env.DB.prepare('SELECT id FROM users WHERE email = ?')
        .bind(normalizedEmail)
        .first();
      if (existing) {
        return jsonResponse({ ok: false, error: 'An account with this email already exists.' }, 409);
      }

      const userId = `${role}-${crypto.randomUUID().slice(0, 8)}`;
      const passwordHash = await hashPassword(password);
      const createdAt = new Date().toISOString().split('T')[0];

      await env.DB.prepare(
        `INSERT INTO users (id, name, email, phone, whatsapp, password_hash, role, college, phone_verified, verification_status, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?)`
      )
        .bind(
          userId,
          name.trim(),
          normalizedEmail,
          phone.trim(),
          phone.trim(),
          passwordHash,
          role,
          college || '',
          role === 'owner' ? 'Pending' : 'Active',
          createdAt
        )
        .run();

      const row = await env.DB.prepare('SELECT * FROM users WHERE id = ?').bind(userId).first();
      return jsonResponse({ ok: true, user: mapUserRow(row) }, 201);
    }

    if (action === 'login') {
      const { email, password, role } = body;
      const normalizedEmail = String(email || '').trim().toLowerCase();

      if (role === 'admin') {
        const expectedPasskey = env.ADMIN_PASSKEY;
        const expectedEmail = String(env.ADMIN_EMAIL || 'wheresmyhostel@gmail.com').trim().toLowerCase();
        if (!expectedPasskey) {
          return jsonResponse(
            {
              ok: false,
              error: 'ADMIN_PASSKEY environment variable is not configured on Cloudflare Pages.',
            },
            500
          );
        }
        if (normalizedEmail !== expectedEmail || password !== expectedPasskey) {
          return jsonResponse({ ok: false, error: 'Invalid admin email or passkey.' }, 401);
        }

        let adminRow = await env.DB.prepare('SELECT * FROM users WHERE role = ? LIMIT 1')
          .bind('admin')
          .first();
        if (!adminRow) {
          const adminId = 'admin-primary';
          const hash = await hashPassword(expectedPasskey);
          await env.DB.prepare(
            `INSERT INTO users (id, name, email, phone, whatsapp, password_hash, role, phone_verified, verification_status, created_at)
             VALUES (?, ?, ?, ?, ?, ?, 'admin', 1, 'Verified', ?)`
          )
            .bind(
              adminId,
              'WheresMyHostel Admin',
              expectedEmail,
              '+91 7091554650',
              '+91 7091554650',
              hash,
              new Date().toISOString().split('T')[0]
            )
            .run();
          adminRow = await env.DB.prepare('SELECT * FROM users WHERE id = ?').bind(adminId).first();
        }
        return jsonResponse({ ok: true, user: mapUserRow(adminRow) });
      }

      const row = await env.DB.prepare('SELECT * FROM users WHERE email = ? AND role = ?')
        .bind(normalizedEmail, role)
        .first();
      if (!row) {
        return jsonResponse({ ok: false, error: 'Account not found for selected role.' }, 404);
      }

      const incomingHash = await hashPassword(password);
      if (row.password_hash !== incomingHash) {
        return jsonResponse({ ok: false, error: 'Incorrect password.' }, 401);
      }

      return jsonResponse({ ok: true, user: mapUserRow(row) });
    }

    if (action === 'update-favorites') {
      const { userId, favorites } = body;
      await env.DB.prepare('UPDATE users SET favorites_json = ? WHERE id = ?')
        .bind(JSON.stringify(favorites || []), userId)
        .run();
      return jsonResponse({ ok: true });
    }

    return jsonResponse({ ok: false, error: 'Unsupported auth action.' }, 400);
  } catch (err) {
    return jsonResponse({ ok: false, error: err.message }, 500);
  }
}
