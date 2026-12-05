import { Brain, Map as MapIcon, DollarSign, Wrench, Cpu, Rocket } from 'lucide-react';

const FEATURES = [
  {
    icon: Brain,
    accent: 'from-fuchsia-500 to-purple-600',
    title: 'Skills Intelligence',
    description: 'Discover exactly which skills your idea demands, matched to your experience level.',
  },
  {
    icon: Wrench,
    accent: 'from-blue-500 to-cyan-500',
    title: 'Tech Stack Matching',
    description: 'Get a curated set of technologies and tools that fit your project domain.',
  },
  {
    icon: MapIcon,
    accent: 'from-purple-500 to-indigo-600',
    title: 'Step-by-Step Roadmap',
    description: 'A four-phase journey from raw concept to launched product, with realistic timelines.',
  },
  {
    icon: DollarSign,
    accent: 'from-emerald-500 to-teal-600',
    title: 'Budget Estimation',
    description: 'Know what your dream costs before you start, with a transparent cost breakdown.',
  },
  {
    icon: Cpu,
    accent: 'from-amber-500 to-orange-600',
    title: 'Instant Generation',
    description: 'A complete, structured project plan appears in seconds — no sign-up required.',
  },
  {
    icon: Rocket,
    accent: 'from-rose-500 to-pink-600',
    title: 'Built for Students',
    description: 'Scoped for small student teams working part-time, from first sketch to launch day.',
  },
];

export default function Features() {
  return (
    <section id="features" className="px-6 py-20 scroll-mt-16">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12 animate-fade-up">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-purple-300">
            Everything you need
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-white">
            From a spark of an idea to a{' '}
            <span className="gradient-text">launch-ready plan</span>
          </h2>
          <p className="mt-4 text-slate-400 leading-relaxed">
            Dream2Reality AI analyses your idea and returns a structured, actionable plan
            across six dimensions.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((f, i) => (
            <div
              key={f.title}
              className="group relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-purple-400/30 hover:shadow-xl hover:shadow-purple-950/40 animate-fade-up"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <span
                className={`inline-flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br ${f.accent} text-white shadow-lg mb-4 transition-transform duration-300 group-hover:scale-110`}
              >
                <f.icon className="w-5 h-5" />
              </span>
              <h3 className="font-semibold text-white text-lg">{f.title}</h3>
              <p className="mt-2 text-sm text-slate-400 leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
