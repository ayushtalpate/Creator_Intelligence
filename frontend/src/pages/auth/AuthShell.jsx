import { BarChart3, Sparkles, TrendingUp, Users } from 'lucide-react';
import BrandLogo from '../../components/common/BrandLogo';

export default function AuthShell({ title, subtitle, children }) {
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-bg-primary text-text-primary">
      {/* Left Branded Showcase */}
      <div className="hidden lg:flex lg:col-span-5 xl:col-span-6 flex-col justify-between p-10 xl:p-14 bg-bg-secondary border-r border-border-subtle relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -right-28 w-96 h-96 rounded-full bg-accent-primary/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-accent-secondary/15 blur-3xl"
        />

        <div className="relative z-10">
          <BrandLogo showTagline />
        </div>

        <div className="relative z-10 max-w-lg space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-primary/10 border border-accent-primary/25 text-xs font-medium text-accent-primary">
            <Sparkles className="w-3.5 h-3.5" />
            Creator-Side Recommendation Engine
          </div>

          <h1 className="text-3xl xl:text-4xl font-semibold tracking-tight leading-tight text-text-primary">
            Turn Creator Data Into Smarter Content Decisions.
          </h1>
          <p className="text-sm text-text-secondary leading-relaxed">
            CreatorPulse connects your YouTube analytics, audience comment sentiment, and
            competitor benchmarks to recommend what your channel should publish next.
          </p>

          {/* Subtle analytical preview card */}
          <div className="rounded-xl bg-bg-card/90 border border-border-subtle p-5 space-y-4 shadow-card">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs font-medium text-text-secondary">
                  Next Topic Opportunity
                </div>
                <div className="text-sm font-semibold text-text-primary mt-0.5">
                  Spring AI + RAG Evaluation with FastAPI
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-md bg-accent-primary/15 text-accent-primary text-xs font-semibold">
                94 / 100 Match
              </span>
            </div>
            <div className="grid grid-cols-3 gap-3 pt-2 border-t border-border-subtle">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-status-success shrink-0" />
                <div>
                  <div className="text-[11px] text-text-muted">Retention</div>
                  <div className="text-xs font-semibold text-text-primary">59.8%</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-accent-primary shrink-0" />
                <div>
                  <div className="text-[11px] text-text-muted">Demand</div>
                  <div className="text-xs font-semibold text-text-primary">42 Q&As</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-accent-secondary shrink-0" />
                <div>
                  <div className="text-[11px] text-text-muted">Sentiment</div>
                  <div className="text-xs font-semibold text-text-primary">74% Pos</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 text-xs text-text-muted">
          JWT-ready for Spring Boot & FastAPI ML integration • Built for creators
        </div>
      </div>

      {/* Right Form Container */}
      <div className="lg:col-span-7 xl:col-span-6 flex flex-col justify-center px-6 py-10 sm:px-12">
        <div className="w-full max-w-md mx-auto space-y-6">
          <div className="lg:hidden">
            <BrandLogo showTagline />
          </div>
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-text-primary">
              {title}
            </h2>
            {subtitle && (
              <p className="text-sm text-text-secondary mt-1.5">{subtitle}</p>
            )}
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
