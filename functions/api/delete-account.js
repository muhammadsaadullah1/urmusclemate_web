/**
 * Cloudflare Pages Function for account deletion.
 *
 * The browser calls this endpoint instead of holding a Supabase key. The
 * function requests the email OTP, verifies it, and only then calls the
 * authenticated `delete-account` edge function with the resulting access
 * token. The edge function performs the actual service-role deletion.
 */

const JSON_HEADERS = { 'Content-Type': 'application/json' };

function json(body, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: JSON_HEADERS });
}

export async function onRequestPost(context) {
  const { request, env } = context;
  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'Invalid request.' }, 400);
  }

  const action = body?.action;
  const email = typeof body?.email === 'string' ? body.email.trim() : '';
  const token = typeof body?.token === 'string' ? body.token.trim() : '';

  if (!email) return json({ error: 'Enter your account email.' }, 400);
  if (!env.SUPABASE_URL || !env.SUPABASE_ANON_KEY) {
    return json({ error: 'Account deletion is unavailable right now.' }, 500);
  }

  const supabase = env.SUPABASE_URL.replace(/\/+$/, '');
  const headers = {
    apikey: env.SUPABASE_ANON_KEY,
    Authorization: `Bearer ${env.SUPABASE_ANON_KEY}`,
    'Content-Type': 'application/json',
  };

  if (action === 'request') {
    const response = await fetch(`${supabase}/auth/v1/otp`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ email, create_user: false }),
    });
    if (!response.ok) {
      return json({ error: 'Could not send a code to that email.' }, response.status);
    }
    return json({ ok: true });
  }

  if (action === 'delete') {
    if (!token) return json({ error: 'Enter the 6-digit code.' }, 400);

    const verify = await fetch(`${supabase}/auth/v1/verify`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ type: 'email', email, token }),
    });
    if (!verify.ok) {
      return json({ error: 'That code is invalid or expired.' }, 401);
    }
    const session = await verify.json();
    const accessToken = session?.access_token;
    if (!accessToken) return json({ error: 'Could not verify that code.' }, 401);

    const deletion = await fetch(`${supabase}/functions/v1/delete-account`, {
      method: 'POST',
      headers: {
        apikey: env.SUPABASE_ANON_KEY,
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
    });
    if (!deletion.ok) {
      return json({ error: 'Could not delete the account. Try again.' }, deletion.status);
    }
    return json({ ok: true });
  }

  return json({ error: 'Unknown action.' }, 400);
}
