export default async function handler(req, res) {
  const key = process.env.LYNX_API_KEY;
  if (!key) return res.status(503).json({ error: "Configure LYNX_API_KEY nas variáveis de ambiente da hospedagem." });
  const limit = Math.min(Math.max(Number(req.query.limit) || 60, 1), 250);
  try {
    const upstream = await fetch("https://api.lynxmetrics.com/v1/roleta-brasileira/results?limit=" + limit, {
      headers: { "x-api-key": key, "accept": "application/json" },
      signal: AbortSignal.timeout(12000)
    });
    const body = await upstream.text();
    res.setHeader("Cache-Control", "no-store");
    res.status(upstream.status).send(body);
  } catch (error) {
    res.status(502).json({ error: "Não foi possível consultar o histórico da API." });
  }
}