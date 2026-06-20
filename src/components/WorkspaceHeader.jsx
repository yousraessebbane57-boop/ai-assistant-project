function WorkspaceHeader({ activeFeature }) {
  return (
    <header className="rounded-[28px] border border-white/10 bg-white/[0.04] p-8 shadow-xl shadow-slate-950/20 backdrop-blur-xl">
      <div className="max-w-4xl">
        <p className="text-sm font-semibold uppercase tracking-[0.26em] text-sky-200">
          {activeFeature.category}
        </p>
        <div className="mt-4">
          <h2 className="text-3xl font-bold tracking-tight text-white">
            {activeFeature.title}
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-200">
            {activeFeature.longDescription}
          </p>
          <p className="mt-5 text-base leading-relaxed text-slate-300">
            Saisissez votre demande puis lancez la génération.
          </p>
        </div>
      </div>
    </header>
  )
}

export default WorkspaceHeader
