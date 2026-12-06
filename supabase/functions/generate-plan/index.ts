import type { Plan } from '../lib/types';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Client-Info, Apikey',
};

const GEMINI_MODEL = 'gemini-3.8-flash';
const GENERATION_CONFIG = {
  temperature: 0.8,
  maxOutputTokens: 4096,
};

const SYSTEM_PROMPT = `You are an expert project mentor for university students. The user gives you a short description of a creative project idea. You produce a practical, personalized project plan.

Respond with ONLY a valid JSON object (no markdown fences, no extra text) matching exactly this shape:
{
  "title": string — a catchy, specific product name derived from their idea (5-10 words max),
  "description": string — 3-5 sentences: what it is, who it serves, why it matters, tailored to their exact idea,
  "category": string — one of: E-Commerce, EdTech, HealthTech, Gaming, Artificial Intelligence, Social Platform, FinTech, FoodTech, TravelTech, Music & Audio, AgriTech, GreenTech, Web & Content, IoT & Hardware, Productivity, Other,
  "difficulty": "Beginner" | "Intermediate" | "Advanced" — based on the idea's technical complexity,
  "durationWeeks": number — realistic total build time for a small student team working part-time,
  "skills": string[] — 5-7 concrete skills the team must learn or apply, specific to this idea,
  "technologies": string[] — 4-7 specific technologies/tools/frameworks suited to this idea,
  "roadmap": [ { "phase": "Phase 1", "title": string, "description": string — 2-3 sentences of concrete, idea-specific actions, "duration": string like "2 weeks" } ] — exactly 4 phases: discovery, prototype/design, core build (MVP), testing/launch,
  "budget": { "total": number — sum of items, "currency": "USD", "items": [ { "name": string, "amount": number } ] — 5-6 realistic cost lines tailored to this idea }
}

Every field must be personalized to the user's idea — different ideas must produce clearly different plans. Do not use generic placeholder text.`;

interface GeminiPart {
  text?: string;
}

interface GeminiResponse {
  candidates?: {
    content?: {
      parts?: GeminiPart[];
    };
    finishReason?: string;
  }[];
  error?: { message?: string };
}

function extractJson(raw: string): unknown {
  const trimmed = raw.trim().replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/, '');
  let parsed: unknown;
  try {
    parsed = JSON.parse(trimmed);
  } catch {
    const start = trimmed.indexOf('{');
    const end = trimmed.lastIndexOf('}');
    if (start === -1 || end === -1 || end <= start) throw new Error('AI response did not contain valid JSON');
    parsed = JSON.parse(trimmed.slice(start, end + 1));
  }
  return parsed;
}

function asStringArray(value: unknown, label: string): string[] {
  if (!Array.isArray(value) || value.length === 0) throw new Error(`Missing or invalid "${label}" in AI response`);
  return value.map((v) => String(v));
}

function validatePlan(raw: unknown): Plan {
  if (typeof raw !== 'object' || raw === null) throw new Error('AI returned an unexpected response');
  const p = raw as Record<string, unknown>;

  const title = String(p.title ?? '').trim();
  const description = String(p.description ?? '').trim();
  if (!title || !description) throw new Error('AI response was missing the project title or description');

  const roadmapRaw = p.roadmap;
  if (!Array.isArray(roadmapRaw) || roadmapRaw.length === 0) throw new Error('AI response was missing the roadmap');
  const roadmap = roadmapRaw.map((step, i) => {
    const s = (step ?? {}) as Record<string, unknown>;
    return {
      phase: String(s.phase ?? `Phase ${i + 1}`),
      title: String(s.title ?? 'Untitled phase'),
      description: String(s.description ?? ''),
      duration: String(s.duration ?? 'TBD'),
    };
  });

  const budgetRaw = (p.budget ?? {}) as Record<string, unknown>;
  const itemsRaw = Array.isArray(budgetRaw.items) ? budgetRaw.items : [];
  const items = itemsRaw.map((it) => {
    const b = (it ?? {}) as Record<string, unknown>;
    return { name: String(b.name ?? 'Cost item'), amount: Math.round(Number(b.amount) || 0) };
  });
  if (items.length === 0) throw new Error('AI response was missing the budget');
  const total = Number(budgetRaw.total) > 0
    ? Math.round(Number(budgetRaw.total))
    : items.reduce((sum, it) => sum + it.amount, 0);

  const diffRaw = String(p.difficulty ?? 'Intermediate');
  const difficulty: Plan['difficulty'] = diffRaw === 'Beginner' || diffRaw === 'Advanced' ? diffRaw : 'Intermediate';

  return {
    title,
    description,
    category: String(p.category ?? 'Other'),
    difficulty,
    durationWeeks: Number(p.durationWeeks) > 0 ? Math.round(Number(p.durationWeeks)) : 8,
    skills: asStringArray(p.skills, 'skills'),
    technologies: asStringArray(p.technologies, 'technologies'),
    roadmap,
    budget: { total, currency: 'USD', items },
  };
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    const apiKey = Deno.env.get('GEMINI_API_KEY');
    if (!apiKey) {
      return new Response(
        JSON.stringify({ error: 'The AI service is not configured yet. Please add the GEMINI_API_KEY secret.' }),
        { status: 503, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
      );
    }

    let idea: unknown;
    try {
      const body = await req.json();
      idea = body?.idea;
    } catch {
      return new Response(
        JSON.stringify({ error: 'We could not read your request. Please try again.' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
      );
    }
    if (typeof idea !== 'string' || idea.trim().length < 10 || idea.trim().length > 2000) {
      return new Response(
        JSON.stringify({ error: 'Please describe your idea in 10 to 2000 characters.' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
      );
    }

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
          contents: [{ role: 'user', parts: [{ text: `Project idea: ${idea.trim()}` }] }],
          generationConfig: GENERATION_CONFIG,
        }),
      },
    );

    if (!res.ok) {
      const errBody = (await res.json().catch(() => null)) as GeminiResponse | null;
      const detail = errBody?.error?.message;
      if (res.status === 429) {
        return new Response(
          JSON.stringify({ error: 'The AI service is very busy right now. Please try again in a moment.' }),
          { status: 429, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
        );
      }
      return new Response(
        JSON.stringify({ error: detail || `The AI service returned an error (${res.status}).` }),
        { status: 502, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
      );
    }

    const body = (await res.json()) as GeminiResponse;
    const text = body.candidates?.[0]?.content?.parts
      ?.map((part) => part.text ?? '')
      .join('');
    if (!text) throw new Error('The AI returned an empty response');

    const plan = validatePlan(extractJson(text));
    return new Response(JSON.stringify({ plan }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (err) {
    return new Response(
      JSON.stringify({ error: err instanceof Error ? err.message : 'Something went wrong generating your plan.' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
    );
  }
});
