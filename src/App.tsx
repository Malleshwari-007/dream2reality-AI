import { useCallback, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import IdeaComposer from './components/IdeaComposer';
import Dashboard from './components/Dashboard';
import { generatePlanWithAI } from './lib/aiClient';
import type { Plan, SavedPlan } from './lib/types';
import { supabase } from './lib/supabase';

export default function App() {
  const [plan, setPlan] = useState<Plan | null>(null);
  const [currentIdea, setCurrentIdea] = useState('');
  const [history, setHistory] = useState<SavedPlan[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    supabase
      .from('project_plans')
      .select('id, idea, plan, created_at')
      .order('created_at', { ascending: false })
      .limit(8)
      .then(({ data, error: err }) => {
        if (err) {
          setError('Could not load saved plans. Please try again later.');
          return;
        }
        setHistory((data ?? []) as SavedPlan[]);
      });
  }, []);

  const handleGenerate = useCallback(async (idea: string) => {
    setIsGenerating(true);
    setError(null);

    try {
      const generated = await generatePlanWithAI(idea);
      setPlan(generated);
      setCurrentIdea(idea);

      const { data, error: insertError } = await supabase
        .from('project_plans')
        .insert({ idea, plan: generated })
        .select('id, idea, plan, created_at')
        .maybeSingle();

      if (insertError) {
        setError('Your plan was generated but could not be saved to history.');
      } else if (data) {
        const saved = data as SavedPlan;
        setHistory((h) => [saved, ...h].slice(0, 8));
      }

      requestAnimationFrame(() => {
        document.getElementById('dashboard')?.scrollIntoView({ behavior: 'smooth' });
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  }, []);

  const handleSelectHistory = useCallback((p: SavedPlan) => {
    setPlan(p.plan);
    setCurrentIdea(p.idea);
    requestAnimationFrame(() => {
      document.getElementById('dashboard')?.scrollIntoView({ behavior: 'smooth' });
    });
  }, []);

  const handleDeleteHistory = useCallback(async (id: string) => {
    setHistory((h) => h.filter((item) => item.id !== id));
    const { error: deleteError } = await supabase
      .from('project_plans')
      .delete()
      .eq('id', id);
    if (deleteError) {
      setError('Could not delete that saved plan.');
    }
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 antialiased">
      <Navbar onStart={() => document.getElementById('composer')?.scrollIntoView({ behavior: 'smooth' })} />
      <Hero onExplore={() => document.getElementById('composer')?.scrollIntoView({ behavior: 'smooth' })} />
      <Features />
      <IdeaComposer onGenerate={handleGenerate} isGenerating={isGenerating} error={error} />
      {plan && (
        <Dashboard
          plan={plan}
          history={history}
          onSelectHistory={handleSelectHistory}
          onDeleteHistory={handleDeleteHistory}
        />
      )}
      <footer className="border-t border-white/5 py-10 px-6 text-center text-sm text-slate-500">
        Dream2Reality AI · Turn Your Imagination Into Innovation
      </footer>
    </div>
  );
}
