# NEXORA — AI Career Operating System

A responsive, browser-based career workspace with a separate interactive demo and optional Gemini-powered career agent.

## Run locally

1. Install Node.js 18 or newer.
2. In this folder, run `npm install`.
3. Run `npm start`.
4. Open `http://localhost:3000`.

## Optional Gemini integration

Set `GEMINI_API_KEY` in the server environment before starting the app. The key stays server-side and is never embedded in browser JavaScript.

Linux/macOS:

```bash
GEMINI_API_KEY="your_key" npm start
```

PowerShell:

```powershell
$env:GEMINI_API_KEY="your_key"
npm start
```

Without a key, the career agent uses clearly labelled rule-based guidance. This is intentional: an unavailable AI request is never presented as a successful Gemini response.

## Included

- Overview dashboard and evidence-based readiness calculation
- Career discovery and role comparison
- Career DNA profile and editable skill levels
- Editable roadmap milestones
- Learning tasks and a short practice quiz
- Project tracker and portfolio export
- Opportunity tracker with explicit sample/unverified labels
- Resume content guidance, JD keyword check, LinkedIn headline draft and interview reflection
- Application tracker
- Context-aware career agent with Gemini server proxy and local fallback
- Analytics, JSON export/import, profile settings, persistent theme
- Separate demo and personal workspaces

## Data and limitations

Personal and demo records are kept separately in browser local storage. This is a hackathon prototype, not a production multi-user service: it has no authentication, cloud database, verified live opportunity feed, or server-side user accounts. Demo student and opportunity records are fictional. The readiness number is an internal guidance indicator based only on recorded evidence, not a hiring prediction. Salary and job-placement predictions are intentionally omitted.
