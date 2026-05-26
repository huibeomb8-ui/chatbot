export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') { res.status(200).end(); return; }
  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer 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' },
      body: JSON.stringify(req.body)
    });
    const data = await response.json();
    res.status(response.status).json(data);
  } catch(e) {
    res.status(500).json({ error: e.message });
  }
}
