function ResultPanel({ output, loading }) {
  return (
    <section className="rounded-[28px] border border-white/10 bg-white/[0.04] p-8 shadow-xl shadow-slate-950/20 backdrop-blur-xl">
      <div className="mb-8">
        <h3 className="text-xl font-semibold text-white">Résultat généré</h3>
        <p className="mt-3 text-base leading-relaxed text-slate-300">
          Le contenu généré s'affiche ici.
        </p>
      </div>

      <div className="min-h-[360px] rounded-[24px] border border-dashed border-white/10 bg-slate-950/55 p-6">
      {loading ? (
        <div className="flex h-full min-h-[300px] flex-col items-center justify-center gap-5 text-center">
          <div className="flex items-center justify-center gap-3">
            <svg
              className="h-6 w-6 animate-spin text-sky-300"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            <span className="text-lg text-white">Génération...</span>
          </div>
          <p className="text-base leading-relaxed text-slate-300">
            En attente de la réponse du backend.
          </p>
        </div>
      ) : output ? (
        <div
          className="rounded-xl border border-white/10 bg-slate-900/70 p-6 text-white transition-all duration-300"
        >
          <pre className="whitespace-pre-wrap font-mono text-base leading-7">
            {output}
          </pre>
        </div>
      ) : (
        <div className="flex h-full min-h-[300px] items-center justify-center rounded-xl border border-white/10 bg-slate-900/40 px-8 text-center text-base leading-relaxed text-slate-300">
          Aucun résultat pour le moment.
        </div>
      )}
      </div>
    </section>
  )
}

export default ResultPanel
