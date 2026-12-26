/* Late-binding metadata proxy: fetches a furnimesh model page server-side
   (no CORS there), extracts the GLB URL + dims, returns JSON to the app. */
export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  let u = '';
  try { u = new URL(req.url, 'https://x').searchParams.get('u') || ''; } catch (e) {}
  if (!/^https:\/\/furnimesh\.com\/library\//.test(u)) {
    res.statusCode = 403; return res.end('forbidden');
  }
  try {
    const r = await fetch(u, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0 Safari/537.36' } });
    const html = await r.text();
    const glb = (html.match(/https:\/\/storage\.googleapis\.com\/furnimesh-3d\/gbl-files\/[a-zA-Z0-9._-]+\.glb/) || [null])[0];
    const og = (html.match(/property="og:image" content="([^"]+)"/) || [null, null])[1];
    const dm = html.match(/(\d+(?:\.\d+)?)\s*[×x]\s*(\d+(?:\.\d+)?)\s*[×x]\s*(\d+(?:\.\d+)?)/);
    const dims = dm ? [+dm[1], +dm[2], +dm[3]] : null;
    res.setHeader('Cache-Control', 'public, max-age=604800');   /* page meta is stable — cache 7d */
    res.end(JSON.stringify({ ok: !!glb, glb, thumb: og || '', dims }));
  } catch (e) {
    res.statusCode = 502; res.end('{"ok":false}');
  }
}
