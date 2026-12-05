# Project memory

## Product intent & audience

- **Dream2Reality AI** — AI-powered web app that converts student ideas into actionable project plans.
- Tagline: "Turn Your Imagination Into Innovation."
- Core flow: idea input → generate plan (via real AI) → dashboard results.
- Target audience: students turning creative ideas into practical projects.

## Brand personality & voice

- Futuristic, inspiring, professional; aspirational tone aimed at students.
- Positioned as a polished AI SaaS product with professional dashboard feel.

## Visual design & UX direction

- Dark theme with purple/blue gradients, glowing orbs, grid backdrop, glass-style cards and nav.
- Homepage: fixed glass navbar (logo, Features link, Get Started), hero with glowing gradient CTA + secondary "Explore Features", six-card features section (skills intelligence, tech matching, roadmap, budget, instant generation, built for students).
- Composer: "What will you build today?" heading, purple glow on focus, live character counter with status text, progress/loading indicators during generation, styled shortcut hints (Ctrl/⌘+Enter).
- Generate button: three-color gradient, hover glow, lift animation, animated lightning icon.
- Results as five titled cards with gradient icons + subtitles: Project Overview (difficulty/duration stat tiles), Required Skills, Technologies, Development Roadmap, Estimated Budget (total badge, percentage labels).
- Micro-interactions: roadmap phases slide on hover, glowing budget bars, polished history hover states; smooth transitions throughout; fully responsive; friendly error states instead of broken screens.
- Lucide icons used consistently for section headers and logo.

## Decisions, constraints & rationale

- Framework: Vite + React with Tailwind, lucide-react icons, `@/` path alias (per `.bolt/prompt` global instructions).
- Plan generation replaced the old client-side heuristic engine with real AI: frontend calls a secure Supabase Edge Function which calls **Google Gemini**; plans tailored per exact user input (different ideas → different plans).
- Gemini API key stored as server-side secret `GEMINI_API_KEY` (Supabase Secrets) — never in frontend code; user must add the key to activate AI (until then, clear "not configured" message shows).
- No hardcoded demo responses; input validated before calling the AI; API errors surfaced as friendly messages.
- Plans persisted to Supabase in a single shared table (no auth); "Previously Generated Plans" section with reopen/delete preserved.
- UI redesign (dark SaaS dashboard) and all existing features (history, loading animations) preserved through the AI integration.
- TypeScript type check and production build verified passing.

## Open questions & assumptions

- AI inactive until user adds `GEMINI_API_KEY` secret — pending confirmation it was added.
- No user accounts — shared plan history assumes privacy isn't a concern; may need per-user storage later.
- Single shared table may need moderation/cleanup strategy over time.
- Gemini output structure/schema assumptions (4-phase roadmap, itemized budget) may need tuning if responses vary.