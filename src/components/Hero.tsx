import { Sparkles, ArrowDown, Wand2 } from 'lucide-react';

interface HeroProps {
  onExplore: () => void;
}

export default function Hero({ onExplore }: HeroProps) {
  return (
    <header id="top" className="relative overflow-hidden pt-32 pb-24 px-6">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-[-10%] left-[15%] w-[500px] h-[500px] rounded-full bg-purple-600/30 blur-[120px] animate-pulse-slow" />
        <div className="absolute top-[10%] right-[10%] w-[400px] h-[400px] rounded-full bg-blue-600/30 blur-[120px] animate-pulse-slower" />
        <div className="absolute bottom-[-20%] left-[40%] w-[300px] h-[300px] rounded-full bg-fuchsia-500/20 blur-[100px] animate-pulse-slow" />
        <div className="absolute inset-0 bg-grid opacity-[0.15]" />
      </div>

      <div className="max-w-4xl mx-auto text-center animate-fade-up">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/15 bg-white/5 backdrop-blur-sm text-sm text-purple-200 mb-8 transition-colors duration-300 hover:border-purple-400/40 hover:bg-purple-500/10">
          <Sparkles className="w-4 h-4" />
          AI-Powered Project Planning for Students
        </div>

        <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold leading-[1.1] tracking-tight">
          <span className="gradient-text">Dream2Reality</span>
          <span className="block text-3xl sm:text-4xl md:text-5xl mt-4 font-bold text-blue-200">
            Turn Your Imagination Into Innovation
          </span>
        </h1>

        <p className="mt-8 text-lg md:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
          Describe any creative idea and watch it transform into a complete project plan —
          with skills, technologies, a step-by-step roadmap, and a budget estimate in seconds.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onExplore}
            className="group relative px-8 py-4 rounded-xl font-semibold text-white bg-gradient-to-r from-purple-600 via-fuchsia-600 to-blue-600 shadow-lg shadow-purple-900/40 transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/50 hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-purple-400/60 active:translate-y-0"
          >
            <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-400 via-fuchsia-400 to-blue-400 opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-40" />
            <span className="relative z-10 flex items-center gap-2">
              Start Building Your Dream
              <ArrowDown className="w-5 h-5 transition-transform duration-300 group-hover:translate-y-1" />
            </span>
          </button>
          <a
            href="#features"
            className="px-8 py-4 rounded-xl font-semibold text-slate-200 border border-white/10 bg-white/5 backdrop-blur-sm transition-all duration-300 hover:bg-white/10 hover:border-white/20 hover:-translate-y-1"
          >
            Explore Features
          </a>
        </div>

        <div className="mt-16 grid grid-cols-3 gap-4 max-w-lg mx-auto text-center">
          {[
            { label: 'Plan Sections', value: '6+' },
            { label: 'Avg. Generation', value: '<1s' },
            { label: 'Roadmap Phases', value: '4' },
          ].map((s) => (
            <div
              key={s.label}
              className="rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm px-4 py-4 transition-all duration-300 hover:border-purple-400/30 hover:bg-purple-500/10 hover:-translate-y-0.5"
            >
              <div className="text-2xl font-bold gradient-text">{s.value}</div>
              <div className="text-xs text-slate-400 mt-1">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="mt-8 inline-flex items-center gap-2 text-xs text-slate-500">
          <Wand2 className="w-3.5 h-3.5" />
          No sign-up needed — your first plan is one sentence away
        </div>
      </div>
    </header>
  );
}
