
const express = require('express');
const path = require('path');

const app = express();

app.use(express.json({ limit: '1mb' }));

app.use(express.static(__dirname));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.post('/api/ai', async (req, res) => {
  const key = process.env.GEMINI_API_KEY;

  if (!key) {
    return res.status(503).json({
      error: 'Gemini API key not configured.'
    });
  }

  try {
    const response = await fetch(
      'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=' +
      encodeURIComponent(key),
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{
            role: 'user',
            parts: [{
              text: String(req.body.message || '').slice(0, 6000)
            }]
          }]
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error: data.error?.message || 'AI request failed'
      });
    }

    res.json({
      text: data.candidates?.[0]?.content?.parts
        ?.map(p => p.text || '').join('\n') || 'No response'
    });

  } catch (error) {
    res.status(500).json({ error: 'AI service unavailable' });
  }
});

if (require.main === module) {
  app.listen(process.env.PORT || 3000);
}

module.exports = app;
