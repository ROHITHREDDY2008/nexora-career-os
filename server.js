ROHITHREDDY2008
ROHITHREDDY2008
Add files via upload
bd54372
 · 
26 minutes ago

Code

Blame
20 lines (20 loc) · 1.57 KB
const express = require('express');
const path = require('path');
const app = express();
app.use(express.json({limit:'1mb'}));
app.use(express.static(__dirname));
app.post('/api/ai', async (req,res) => {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return res.status(503).json({error:'Gemini is not configured. Add GEMINI_API_KEY to your environment.'});
  try {
    const response = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key='+encodeURIComponent(key), {
      method:'POST', headers:{'Content-Type':'application/json'},
      body:JSON.stringify({systemInstruction:{parts:[{text:'You are NEXORA, a practical AI career coach. Use the supplied student context. Never invent saved progress, opportunities, qualifications or facts. Distinguish suggestions from verified information. Be concise and give actionable steps.'}]},contents:[{role:'user',parts:[{text:`STUDENT CONTEXT:\n${JSON.stringify(req.body.context||{})}\n\nUSER MESSAGE:\n${String(req.body.message||'').slice(0,6000)}`}]}],generationConfig:{temperature:0.5,maxOutputTokens:900}})
    });
    const data = await response.json();
    if (!response.ok) return res.status(response.status).json({error:data.error?.message||'Gemini request failed'});
    res.json({text:data.candidates?.[0]?.content?.parts?.map(p=>p.text||'').join('\n')||'No response returned.'});
  } catch(e) { res.status(500).json({error:'AI service unavailable. Please retry.'}); }
});
const port = process.env.PORT || 3000;
app.listen(port,()=>console.log(`NEXORA running at http://localhost:${port}`));
‎response‎
5 ReferencesSearch

‎In this file‎
    const response = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key='+encodeURIComponent(key), {
    const data = await response.json();
    if (!response.ok) return res.status(response.status).json({error:data.error?.message||'Gemini request failed'});
    if (!response.ok) return res.status(response.status).json({error:data.error?.message||'Gemini request failed'});
    res.json({text:data.candidates?.[0]?.content?.parts?.map(p=>p.text||'').join('\n')||'No response returned.'});
