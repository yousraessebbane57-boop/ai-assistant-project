function FeatureSidebar({ features, activeFeatureId, onSelectFeature }) {
  return (
    <aside className="relative overflow-hidden rounded-[28px] border border-white/10 bg-slate-950/65 p-8 shadow-2xl shadow-slate-950/40 backdrop-blur-xl">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-300/40 to-transparent" />

      <div className="mb-10">
        <div className="inline-flex items-center gap-3 rounded-full border border-sky-400/20 bg-sky-400/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.24em] text-sky-200">
          Plateforme IA
        </div>
        <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-white">
          Assistant IA professionnel
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-200">
          Une interface unique pour rédiger, répondre, résumer et organiser.
        </p>
      </div>

      <nav className="space-y-4">
        {features.map((feature) => {
          const isActive = feature.id === activeFeatureId

          return (
            <button
              key={feature.id}
              type="button"
              onClick={() => onSelectFeature(feature.id)}
              className={`w-full rounded-2xl border p-5 text-left transition duration-200 ${
                isActive
                  ? 'border-sky-300/30 bg-gradient-to-br from-sky-400/18 to-cyan-300/8 text-white shadow-lg shadow-sky-900/20'
                  : 'border-white/8 bg-white/[0.03] text-slate-300 hover:border-white/15 hover:bg-white/[0.06]'
              }`}
            >
              <div className="flex items-start gap-4">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h2 className="text-lg font-semibold text-white">
                      {feature.title}
                    </h2>
                    {feature.isOptional ? (
                      <span className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-200">
                        Optionnel
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-2 text-base leading-relaxed text-slate-300">
                    {feature.description}
                  </p>
                </div>
              </div>
            </button>
          )
        })}
      </nav>
    </aside>
  )
}

export default FeatureSidebar
