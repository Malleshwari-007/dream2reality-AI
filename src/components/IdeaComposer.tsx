import { useState } from 'react';
import { Wand2, Loader2, AlertCircle, Lightbulb, Zap } from 'lucide-react';

const EXAMPLE_IDEAS = [
  'A mental wellness app for students with mood tracking and meditation',
  'An AI-powered recipe app that suggests meals from fridge photos',
  'A smart campus marketplace where students trade textbooks',
];

interface IdeaComposerProps {
  onGenerate: (idea: string) => void;
  isGenerating: boolean;
  error: string | null;
}

export default function IdeaComposer({ onGenerate, isGenerating, error }: IdeaComposerProps) {
  const [idea, setIdea] = useState('');
  const [focused, setFocused] = useState(false);

  const canSubmit = idea.trim().length >= 10 && !isGenerating;

  return (
    <section id="composer" className="px-6 py-16 scroll-mt-16">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-300">
            Step 1 · Your Idea
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-white">
            What will you <span className="gradient-text">build today?</span>
          </h2>
        </div>

        <div
          className={`relative rounded-2xl border bg-white/5 backdrop-blur-xl p-6 sm:p-8 shadow-2xl shadow-purple-950/30 transition-all duration-500 ${
            focused ? 'border-purple-400/40 shadow-purple-800/40' : 'border-white/10'
          }`}
        >
          <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-purple-400/60 to-transparent" />
          {isGenerating && (
            <div className="absolute inset-x-0 top-0 h-0.5 overflow-hidden rounded-t-2xl">
              <div className="h-full w-1/2 bg-gradient-to-r from-transparent via-fuchsia-400 to-transparent animate-progress" />
            </div>
          )}

          <label htmlFor="idea-input" className="flex items-center gap-2 text-sm font-medium text-purple-200 mb-3">
            <Lightbulb className="w-4 h-4" />
            Describe your idea
          </label>
          <textarea
            id="idea-input"
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && (e.metaKey || e.ctrlKey) && canSubmit) onGenerate(idea);
            }}
            rows={5}
            placeholder="e.g. An app that helps university students find study buddies based on their courses and schedules..."
            className="w-full rounded-xl bg-slate-950/60 border border-white/10 px-4 py-3.5 text-slate-100 placeholder-slate-500 resize-none focus:outline-none focus:ring-2 focus:ring-purple-500/70 focus:border-transparent transition-all duration-300 leading-relaxed"
            disabled={isGenerating}
          />
          <div className="mt-2 flex justify-between text-xs text-slate-500">
            <span>{idea.trim().length < 10 ? 'Write at least 10 characters' : 'Looks good — ready to generate'}</span>
            <span>{idea.trim().length} chars</span>
          </div>

          <div className="mt-4">
            <div className="text-xs font-medium text-slate-400 mb-2">Need inspiration? Try one:</div>
            <div className="flex flex-wrap gap-2">
              {EXAMPLE_IDEAS.map((ex, i) => (
                <button
                  key={ex}
                  onClick={() => setIdea(ex)}
                  disabled={isGenerating}
                  className="text-xs px-3 py-1.5 rounded-full border border-white/10 bg-white/5 text-slate-300 transition-all duration-200 hover:bg-purple-600/20 hover:border-purple-400/40 hover:text-white hover:-translate-y-0.5 disabled:opacity-40 disabled:hover:translate-y-0"
                  style={{ transitionDelay: `${i * 20}ms` }}
                >
                  {ex.length > 42 ? ex.slice(0, 42) + '…' : ex}
                </button>
              ))}
            </div>
          </div>

          {error && (
            <div className="mt-4 flex items-center gap-2 text-sm text-red-300 bg-red-500/10 border border-red-500/30 rounded-lg px-4 py-3 animate-fade-up">
              <AlertCircle className="w-4 h-4 shrink-0" />
              {error}
            </div>
          )}

          <button
            onClick={() => onGenerate(idea)}
            disabled={!canSubmit}
            className="group relative mt-6 w-full sm:w-auto px-8 py-4 rounded-xl font-semibold text-white bg-gradient-to-r from-purple-600 via-fuchsia-600 to-blue-600 shadow-lg shadow-purple-900/40 transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/50 hover:-translate-y-1 active:translate-y-0 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-purple-400/60"
          >
            <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-400 via-fuchsia-400 to-blue-400 opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-40 group-disabled:opacity-0" />
            <span className="relative z-10 flex items-center justify-center gap-2">
              {isGenerating ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Dreaming up your plan...
                </>
              ) : (
                <>
                  <Zap className="w-5 h-5 transition-transform duration-300 group-hover:scale-125 group-hover:rotate-12" />
                  Generate Project Plan
                </>
              )}
            </span>
          </button>
          <p className="mt-3 text-xs text-slate-500">
            Tip: press <kbd className="px-1.5 py-0.5 rounded bg-white/10 border border-white/10 text-slate-300">Ctrl/⌘</kbd>
            {' + '}
            <kbd className="px-1.5 py-0.5 rounded bg-white/10 border border-white/10 text-slate-300">Enter</kbd>
            {' '}to generate
          </p>
        </div>
      </div>
    </section>
  );
}
