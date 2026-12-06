# Project memory

## Product intent & audience

- **Dream2Reality AI** — AI-powered web app that converts student ideas into actionable project plans.
- Tagline: "Turn Your Imagination Into Innovation."
- Core flow: idea input → generate plan (via real AI) → dashboard results.
- Target audience: students turning creative ideas into practical projects.

## Brand personality & voice

- Futuristic, inspiring, professional; aspirational tone aimed at students.
- Polished AI SaaS product feel with professional dashboard.

## Visual design & UX direction

- Dark theme with purple/blue gradients, glowing orbs, grid backdrop, glass-style cards and nav.
- Homepage: fixed glass navbar, hero with glowing gradient CTA + "Explore Features", six-card features section (skills intelligence, tech matching, roadmap, budget, instant generation, built for students).
- Composer: "What will you build today?" heading, purple focus glow, live character counter, progress/loading indicators, styled shortcut hints (Ctrl/⌘+Enter).
- Generate button: three-color gradient, hover glow/lift, animated lightning icon.
- Results: five titled cards with gradient icons — Project Overview (difficulty/duration stat tiles), Required Skills, Technologies, Development Roadmap, Estimated Budget (total badge, percentage labels).
- Micro-interactions: roadmap phases slide on hover, glowing budget bars, polished history hovers; fully responsive; friendly error states.
- Lucide icons used consistently for section headers and logo.
- UI/design explicitly preserved through AI integration; user directive to not change it.

## Decisions, constraints & rationale

- Framework: Vite + React with Tailwind, lucide-react icons, `@/` path alias (per `.bolt/prompt` global instructions).
- Plan generation: frontend calls a secure Supabase Edge Function which calls **Google Gemini**; no client-side heuristic engine, no hardcoded demo responses.
- Gemini API key stored as server-side secret `GEMINI_API_KEY` (Supabase Secrets) — never in frontend code.
- **Model update:** original model name `gemini-2.0-flash` was retired by Google; function updated to current model `gemini-3.8-flash` and redeployed. Verified working end-to-end (2025-ish session).
- Tested with multiple distinct ideas (wellness app "MindCampus", textbook marketplace "BookBound", recipe app "SnapChef") — each returned fully personalized, different plans, confirming no templating.
- Error handling hardened: friendly messages for invalid/too-short input and malformed requests (replaced a raw parse-error message); validation runs before AI call.
- Plans persisted to Supabase in a single shared table (no auth); "Previously Generated Plans" section with reopen/delete preserved.
- Generation latency is real model output: ~30–60s per plan; existing "Dreaming up your plan..." loading animation covers this.
- TypeScript check and production build verified passing.

## Open questions & assumptions

- AI is active assuming the `GEMINI_API_KEY` secret remains configured — confirm key rotation/management strategy.
- No user accounts — shared plan history assumes privacy isn't a concern; may need per-user storage later.
- Single shared table may need moderation/cleanup strategy over time.
- Gemini output schema assumptions (4-phase roadmap, itemized budget) may need tuning if responses vary.
- Model name can be retired again by Google; may need future updates when Gemini deprecates `gemini-3.8-flash`.