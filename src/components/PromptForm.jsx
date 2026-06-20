function PromptForm({
  input,
  setInput,
  onSubmit,
  loading,
  activeFeature,
}) {
  const featureTitle =
    typeof activeFeature === 'string' ? activeFeature : activeFeature?.title
  const featureInstructions =
    typeof activeFeature === 'object' ? activeFeature?.instructions : ''
  const featurePlaceholder =
    typeof activeFeature === 'object' ? activeFeature?.placeholder : ''

  return (
    <section className="rounded-[28px] border border-white/10 bg-slate-950/55 p-8 shadow-xl shadow-slate-950/20 backdrop-blur-xl">
      <div className="mb-8">
        <h3 className="text-xl font-semibold text-white">Saisie</h3>
        <p className="mt-3 text-base leading-relaxed text-slate-300">
          {featureInstructions || 'Renseignez votre demande.'}
        </p>
      </div>

      <form
        className="space-y-6"
        onSubmit={(event) => {
          event.preventDefault()
          onSubmit(event)
        }}
      >
        <label className="block">
          <span className="mb-4 block text-base font-medium text-slate-200">
            Votre demande
          </span>
          <textarea
            id="input"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder={featurePlaceholder}
            className="h-72 w-full rounded-[24px] border border-white/10 bg-white/[0.04] p-4 text-base leading-7 text-white outline-none transition placeholder:text-slate-400 focus:border-sky-300/40 focus:bg-slate-900/70"
          />
        </label>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-sky-400 to-cyan-300 px-6 py-3 text-base font-bold text-slate-950 transition hover:scale-[1.01] hover:shadow-lg hover:shadow-sky-500/20 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? 'Génération...' : `Générer ${featureTitle ?? ''}`.trim()}
          </button>
        </div>
      </form>
    </section>
  )
}

export default PromptForm
