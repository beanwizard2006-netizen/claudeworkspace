# EXLPraxis.ai — Interactive Product Prototype

A high-fidelity prototype of **EXLPraxis.ai**, EXL's Enterprise Context Layer: the
platform that gives AI and autonomous agents trusted business context — so they
reason like an employee, not over isolated data. Built to the reference
architecture in the project charter, with insurance content throughout.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:5173 (optimized for desktop, 1280×800 and up).

## Deploy as a Streamlit app

The prototype is a React/Vite SPA, so the Streamlit deployment embeds a prebuilt,
fully self-contained single-file bundle (`dist-single/index.html` — all JS, CSS and
fonts inlined) inside a full-bleed Streamlit component. No backend or API is needed;
the whole experience runs client-side inside the embed.

Run it locally:

```bash
npm install
npm run build:single      # writes the self-contained dist-single/index.html
pip install -r requirements.txt
streamlit run streamlit_app.py
```

Deploy on **Streamlit Community Cloud** (free):

1. Push this repo to GitHub (already done on the working branch).
2. Go to https://share.streamlit.io → **Create app** → **Deploy a public app from GitHub**.
3. Pick this repository and branch; set **Main file path** to `streamlit_app.py`.
4. Click **Deploy**. Streamlit installs `requirements.txt` and serves the app.

Streamlit Cloud does **not** run `npm`, so the built `dist-single/index.html` is
committed to the repo. After changing the React source, re-run `npm run build:single`
and commit the regenerated bundle, then redeploy.

## What it demonstrates

- **The Console** — the live application: a breathing Use-Case Context Graph fed in
  real time by six insurance platform connectors, a working chat whose every answer
  lights up the exact subgraph and sources it was grounded in, and expert agents
  streaming step-by-step execution traces (two can be triggered on demand).
- **How it works** — a single continuous scroll through the backend, mirroring the
  charter architecture bottom→top: connectors → semantic layer → Enterprise Context
  Graph ∥ Domain Expertise Graph → the merge into the Use-Case Context Graph →
  query traversal & grounded retrieval → expert agent execution.

## Notes

- Fully self-contained: the chat runs on a seeded client-side response engine over a
  hardcoded insurance knowledge base (claims, policies, TX/FL regulation, expertise
  fingerprints). To wire a live model instead, provide
  `window.__EXLPRAXIS_LLM__ = async (query) => string` (e.g. a proxy to
  `claude-sonnet-4-6`) — no API key is ever required or exposed by the prototype.
- All state is in memory; nothing is persisted. `prefers-reduced-motion` is honored
  in both experiences with static fallbacks that still tell the full story.
- Stack: React 18 · Vite · Tailwind · Framer Motion · GSAP ScrollTrigger · d3-force
  with a custom canvas renderer.
