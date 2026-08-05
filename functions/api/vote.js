// Cloudflare Pages Function: /api/vote
// KV binding necessário: VOTES (criar no dashboard e vincular ao projeto Pages).
// GET  /api/vote?slug=bling      -> { count }
// POST /api/vote {slug, direction} -> { count } | 429 se já votou nas últimas 24h

const DAY = 86400;

export async function onRequestGet({ request, env }) {
  const slug = new URL(request.url).searchParams.get('slug');
  if (!slug || !/^[a-z0-9-]{1,60}$/.test(slug)) return json({ error: 'slug inválido' }, 400);
  const count = Number((await env.VOTES.get(`count:${slug}`)) || 0);
  return json({ count });
}

export async function onRequestPost({ request, env }) {
  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'json inválido' }, 400);
  }
  const { slug, direction } = body || {};
  if (!slug || !/^[a-z0-9-]{1,60}$/.test(slug)) return json({ error: 'slug inválido' }, 400);
  if (direction !== 'up') return json({ error: 'direction inválido' }, 400);

  const ip = request.headers.get('cf-connecting-ip') || 'unknown';
  const rlKey = `rl:${ip}:${slug}`;
  if (await env.VOTES.get(rlKey)) return json({ error: 'um voto por app a cada 24h' }, 429);

  const key = `count:${slug}`;
  const count = Number((await env.VOTES.get(key)) || 0) + 1;
  await env.VOTES.put(key, String(count));
  await env.VOTES.put(rlKey, '1', { expirationTtl: DAY });
  return json({ count });
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store' }
  });
}
