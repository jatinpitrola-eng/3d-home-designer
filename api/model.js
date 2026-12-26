/* Edge proxy: streams furnimesh GLB from GCS — GCS has no CORS headers,
   so the app fetches same-origin /api/model?u=<encoded gcs url>. Allowlist enforced. */
export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  const u = (() => { try { return new URL(req.url, 'https://x').searchParams.get('u') || ''; } catch (e) { return ''; } })();
  if (!/^https:\/\/storage\.googleapis\.com\/furnimesh-3d\//.test(u)) {
    res.statusCode = 403; return res.end('forbidden');
  }
  try {
    const range = req.headers.range;
    const up = await fetch(u, { headers: range ? { range } : {} });
    if (!up.ok && up.status !== 206) { res.statusCode = 502; return res.end('upstream ' + up.status); }
    res.statusCode = up.status;
    const h = up.headers;
    ['content-type','content-length','content-range','accept-ranges','etag','cache-control']
      .forEach(k => { const v = h.get(k); if (v) res.setHeader(k, v); });
    if (!h.get('cache-control')) res.setHeader('Cache-Control', 'public, max-age=86400');
    const buf = Buffer.from(await up.arrayBuffer());
    res.end(buf);
  } catch (e) {
    res.statusCode = 504; res.end('proxy error');
  }
}
