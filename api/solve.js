export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { problemDescription, language = 'python' } = req.body;
  
  if (!problemDescription) {
    return res.status(400).json({ error: 'Problem description required' });
  }

  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${process.env.GEMINI_API_KEY}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: `Solve this coding problem. Return JSON with approach, pseudocode, solution in ${language}. Problem: ${problemDescription}`
          }]
        }]
      })
    });

    const data = await response.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
    
    try {
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      const parsed = JSON.parse(jsonMatch[0]);
      res.json(parsed);
    } catch {
      res.json({ approach: text.substring(0, 200), pseudocode: 'See solution', solution: text });
    }
  } catch (error) {
    res.status(500).json({ approach: 'API Error', pseudocode: '', solution: '' });
  }
}
