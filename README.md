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
