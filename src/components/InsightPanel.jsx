function InsightPanel({ activeFeature }) {
  return (
    <section className="rounded-[28px] border border-white/10 bg-slate-950/55 p-6 shadow-xl shadow-slate-950/20 backdrop-blur-xl">
      <h3 className="text-xl font-semibold text-white">
        Pourquoi les équipes l'utilisent
      </h3>
      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {activeFeature.benefits.map((benefit) => (
          <article
            key={benefit.title}
            className="rounded-2xl border border-white/10 bg-white/[0.04] p-4"
          >
            <div className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-200/80">
              {benefit.title}
            </div>
            <p className="mt-3 text-sm leading-6 text-slate-400">
              {benefit.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default InsightPanel
