import {
  Brain, Wrench, Map as MapIcon, DollarSign, Sparkles, Trash2, Clock, Gauge, History,
  FileText, ArrowRight, Wallet,
} from 'lucide-react';
import type { Plan, SavedPlan } from '../lib/types';

const DIFFICULTY_STYLES: Record<Plan['difficulty'], string> = {
  Beginner: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30',
  Intermediate: 'bg-amber-500/15 text-amber-300 border-amber-400/30',
  Advanced: 'bg-rose-500/15 text-rose-300 border-rose-400/30',
};

interface DashboardProps {
  plan: Plan;
  history: SavedPlan[];
  onSelectHistory: (p: SavedPlan) => void;
  onDeleteHistory: (id: string) => void;
}

export default function Dashboard({ plan, history, onSelectHistory, onDeleteHistory }: DashboardProps) {
  return (
    <section id="dashboard" className="px-6 py-16 scroll-mt-16">
      <div className="max-w-6xl mx-auto space-y-8 animate-fade-up">
        <div className="text-center mb-4">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-purple-300">
            Step 2 · Your Plan
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-white">
            Your project <span className="gradient-text">dashboard</span>
          </h2>
        </div>

        {/* Project Overview */}
        <Card
          icon={<FileText className="w-5 h-5" />}
          title="Project Overview"
          accent="from-purple-500 to-fuchsia-600"
          wide
          glow
        >
          <div className="flex flex-wrap items-start justify-between gap-6">
            <div className="min-w-0 flex-1">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-purple-300 bg-purple-500/15 border border-purple-400/30 rounded-full px-3 py-1 mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                {plan.category}
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">{plan.title}</h3>
              <p className="mt-4 text-slate-300 leading-relaxed">{plan.description}</p>
            </div>
            <div className="shrink-0 grid grid-cols-2 gap-3 sm:min-w-[220px]">
              <StatTile label="Difficulty" value={plan.difficulty} className={DIFFICULTY_STYLES[plan.difficulty]} />
              <StatTile label="Duration" value={`~${plan.durationWeeks} wks`} className="bg-blue-500/15 text-blue-300 border-blue-400/30" />
            </div>
          </div>
        </Card>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Required Skills */}
          <Card
            icon={<Brain className="w-5 h-5" />}
            title="Required Skills"
            accent="from-fuchsia-500 to-purple-600"
            subtitle={`${plan.skills.length} to master`}
          >
            <ul className="flex flex-wrap gap-2">
              {plan.skills.map((s) => (
                <li
                  key={s}
                  className="text-sm px-3 py-1.5 rounded-lg bg-purple-500/10 border border-purple-400/25 text-purple-200 transition-all duration-200 hover:bg-purple-500/25 hover:-translate-y-0.5 cursor-default"
                >
                  {s}
                </li>
              ))}
            </ul>
          </Card>

          {/* Technologies */}
          <Card
            icon={<Wrench className="w-5 h-5" />}
            title="Technologies"
            accent="from-blue-500 to-cyan-500"
            subtitle={`${plan.technologies.length} in the stack`}
          >
            <ul className="flex flex-wrap gap-2">
              {plan.technologies.map((t) => (
                <li
                  key={t}
                  className="text-sm px-3 py-1.5 rounded-lg bg-blue-500/10 border border-blue-400/25 text-blue-200 transition-all duration-200 hover:bg-blue-500/25 hover:-translate-y-0.5 cursor-default"
                >
                  {t}
                </li>
              ))}
            </ul>
          </Card>
        </div>

        {/* Development Roadmap */}
        <Card
          icon={<MapIcon className="w-5 h-5" />}
          title="Development Roadmap"
          accent="from-purple-500 to-indigo-600"
          subtitle="Four phases from concept to launch"
          wide
        >
          <ol className="relative border-l border-white/15 space-y-8 ml-2">
            {plan.roadmap.map((step, i) => (
              <li
                key={step.phase}
                className="group ml-6 animate-fade-up transition-transform duration-300 hover:translate-x-1"
                style={{ animationDelay: `${i * 120}ms` }}
              >
                <span className="absolute -left-[13px] flex items-center justify-center w-6 h-6 rounded-full bg-gradient-to-br from-purple-500 to-blue-600 text-[11px] font-bold text-white shadow-lg shadow-purple-900/50 transition-transform duration-300 group-hover:scale-110">
                  {i + 1}
                </span>
                <div className="flex flex-wrap items-center gap-3">
                  <h4 className="font-semibold text-white">{step.title}</h4>
                  <span className="text-xs text-slate-400 border border-white/10 rounded-full px-2.5 py-0.5 bg-white/5">
                    {step.phase} · {step.duration}
                  </span>
                </div>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">{step.description}</p>
              </li>
            ))}
          </ol>
        </Card>

        {/* Estimated Budget */}
        <Card
          icon={<DollarSign className="w-5 h-5" />}
          title="Estimated Budget"
          accent="from-emerald-500 to-teal-600"
          subtitle="Transparent cost breakdown"
          wide
          headerExtra={
            <div className="flex items-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-500/15 px-4 py-2">
              <Wallet className="w-4 h-4 text-emerald-300" />
              <span className="text-lg font-bold text-emerald-300">
                {plan.budget.total} {plan.budget.currency}
              </span>
            </div>
          }
        >
          <div className="space-y-4">
            {plan.budget.items.map((item) => {
              const pct = Math.round((item.amount / plan.budget.total) * 100);
              return (
                <div key={item.name} className="group">
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="text-slate-300 group-hover:text-white transition-colors">{item.name}</span>
                    <span className="font-semibold text-white">
                      {item.amount} {plan.budget.currency}
                      <span className="ml-2 text-xs font-normal text-slate-500">{pct}%</span>
                    </span>
                  </div>
                  <div className="h-2.5 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-teal-500 transition-all duration-1000 group-hover:shadow-[0_0_12px_rgba(52,211,153,0.5)]"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* History */}
        {history.length > 0 && (
          <Card
            icon={<History className="w-5 h-5" />}
            title="Previously Generated Plans"
            accent="from-slate-500 to-slate-700"
            wide
          >
            <ul className="divide-y divide-white/5">
              {history.map((h) => (
                <li key={h.id} className="flex items-center gap-3 py-3 group">
                  <button
                    onClick={() => onSelectHistory(h)}
                    className="flex-1 text-left rounded-lg px-3 py-2 -mx-3 transition-colors duration-200 hover:bg-white/5"
                  >
                    <div className="text-sm text-slate-300 group-hover:text-white transition-colors line-clamp-1 flex items-center gap-2">
                      {h.idea}
                      <ArrowRight className="w-3.5 h-3.5 shrink-0 text-slate-600 group-hover:text-purple-300 transition-colors" />
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      {h.plan.title} · {new Date(h.created_at).toLocaleDateString()}
                    </div>
                  </button>
                  <button
                    onClick={() => onDeleteHistory(h.id)}
                    aria-label="Delete saved plan"
                    className="p-2 rounded-lg text-slate-500 hover:text-red-300 hover:bg-red-500/10 transition-all duration-200 hover:scale-110"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </li>
              ))}
            </ul>
          </Card>
        )}

        <div className="flex justify-center pb-8">
          <button
            onClick={() => document.getElementById('composer')?.scrollIntoView({ behavior: 'smooth' })}
            className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-purple-200 border border-purple-400/30 bg-purple-500/10 transition-all duration-300 hover:bg-purple-500/25 hover:border-purple-400/50 hover:-translate-y-1 hover:shadow-lg hover:shadow-purple-900/40 focus:outline-none focus:ring-2 focus:ring-purple-400/60"
          >
            <Gauge className="w-4 h-4 transition-transform duration-300 group-hover:rotate-180" />
            Generate Another Dream
          </button>
        </div>
      </div>
    </section>
  );
}

function StatTile({ label, value, className }: { label: string; value: string; className: string }) {
  return (
    <div className={`rounded-xl border px-4 py-3 text-center ${className}`}>
      <div className="text-sm font-bold">{value}</div>
      <div className="text-[11px] uppercase tracking-wide opacity-70 mt-0.5">{label}</div>
    </div>
  );
}

function Card({
  icon, title, accent, subtitle, wide, glow, headerExtra, children,
}: {
  icon: React.ReactNode;
  title: string;
  accent: string;
  subtitle?: string;
  wide?: boolean;
  glow?: boolean;
  headerExtra?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 sm:p-8 shadow-xl shadow-purple-950/20 transition-all duration-300 hover:border-white/20 hover:shadow-2xl hover:shadow-purple-900/30 ${
        wide ? '' : ''
      }`}
    >
      {glow && <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-fuchsia-400/60 to-transparent" />}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div className="flex items-center gap-3">
          <span className={`inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br ${accent} text-white shadow-lg transition-transform duration-300 hover:scale-110`}>
            {icon}
          </span>
          <div>
            <h3 className="font-semibold text-white text-lg leading-tight">{title}</h3>
            {subtitle && <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>}
          </div>
        </div>
        {headerExtra}
      </div>
      {children}
    </div>
  );
}
