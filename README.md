# AgentShield prototype

An interactive frontend demonstration of tool-call decisions using fictional local data. No real agent, email, external request, or approval service is connected.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. Use `npm run build` to create a production build and `npm run preview` to preview it.

Approvals and theme changes are held in browser memory for the current session and reset on reload. The 3D scene is loaded separately and has a static reduced-motion fallback.
