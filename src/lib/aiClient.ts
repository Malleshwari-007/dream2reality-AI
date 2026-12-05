import type { Plan } from './types';

export async function generatePlanWithAI(idea: string): Promise<Plan> {
  const response = await fetch(
    `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/generate-plan`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ idea }),
    },
  );

  if (!response.ok) {
    let message = 'Something went wrong while generating your plan. Please try again.';
    try {
      const body = await response.json();
      if (body && typeof body.error === 'string') message = body.error;
    } catch {
      // keep default message for non-JSON error responses
    }
    throw new Error(message);
  }

  const body = await response.json();
  if (!body || typeof body !== 'object' || !body.plan) {
    throw new Error('The AI returned an unexpected response. Please try again.');
  }
  return body.plan as Plan;
}
