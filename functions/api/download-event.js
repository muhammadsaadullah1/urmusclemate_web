const JSON_HEADERS = { 'Content-Type': 'application/json' };
const PLATFORMS = ['ios', 'android', 'desktop', 'unknown'];
const EVENT_TYPES = ['visit', 'click'];
const SOURCE_PATTERN = /^[a-z0-9_-]{1,32}$/;
const BOT_PATTERN = /bot|crawl|spider|slurp|preview|facebookexternalhit|headless/i;
const MAX_BODY_BYTES = 512;

function json(body, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: JSON_HEADERS });
}

export async function onRequestPost({ request, env }) {
  if (!env.SUPABASE_URL || !env.SUPABASE_ANON_KEY || !env.DOWNLOAD_EVENT_SECRET) {
    return json({ error: 'Analytics unavailable.' }, 503);
  }

  // Browsers send Origin on every POST; reject any request that is not from this site.
  if (request.headers.get('origin') !== new URL(request.url).origin) {
    return json({ error: 'Forbidden.' }, 403);
  }

  // Crawlers and link-preview fetchers are not visitors: drop them without an error.
  if (BOT_PATTERN.test(request.headers.get('user-agent') || '')) {
    return new Response(null, { status: 204 });
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) return json({ error: 'Request too large.' }, 413);

  let body;
  try {
    body = JSON.parse(raw);
  } catch {
    return json({ error: 'Invalid request.' }, 400);
  }

  const eventType = body?.eventType;
  const platform = body?.platform;
  if (!EVENT_TYPES.includes(eventType)) return json({ error: 'Invalid event.' }, 400);
  if (!PLATFORMS.includes(platform)) return json({ error: 'Invalid platform.' }, 400);
  const source = typeof body.source === 'string' && SOURCE_PATTERN.test(body.source) ? body.source : null;

  const base = env.SUPABASE_URL.replace(/\/+$/, '');
  const response = await fetch(`${base}/rest/v1/rpc/record_download_event`, {
    method: 'POST',
    headers: {
      apikey: env.SUPABASE_ANON_KEY,
      Authorization: `Bearer ${env.SUPABASE_ANON_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      p_secret: env.DOWNLOAD_EVENT_SECRET,
      p_event_type: eventType,
      p_platform: platform,
      p_source: source,
    }),
  });

  if (!response.ok) return json({ error: 'Could not record event.' }, 502);
  return new Response(null, { status: 204 });
}
