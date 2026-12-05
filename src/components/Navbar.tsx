import { Sparkles, Zap } from 'lucide-react';

interface NavbarProps {
  onStart: () => void;
}

export default function Navbar({ onStart }: NavbarProps) {
  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-slate-950/70 backdrop-blur-xl">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5 group">
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-purple-500 to-blue-600 shadow-lg shadow-purple-900/50 transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3">
            <Sparkles className="w-5 h-5 text-white" />
          </span>
          <span className="font-bold text-lg tracking-tight">
            <span className="gradient-text">Dream2Reality</span>
            <span className="text-slate-400 font-medium"> AI</span>
          </span>
        </a>

        <div className="flex items-center gap-3">
          <a
            href="#features"
            className="hidden sm:inline-flex text-sm text-slate-300 hover:text-white transition-colors px-3 py-2"
          >
            Features
          </a>
          <button
            onClick={onStart}
            className="inline-flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-lg text-white bg-gradient-to-r from-purple-600 to-blue-600 shadow-md shadow-purple-900/40 transition-all duration-300 hover:shadow-purple-500/40 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-purple-400/60"
          >
            <Zap className="w-4 h-4" />
            Get Started
          </button>
        </div>
      </div>
    </nav>
  );
}
