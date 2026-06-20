import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import PromptForm from '../components/PromptForm'
import ResultPanel from '../components/ResultPanel'
import { runAssistantAction } from '../services/api'
import { featureConfig } from '../services/featureConfig'

function FeaturePageLayout({ featureId }) {
  const feature = useMemo(
    () => featureConfig.find((item) => item.id === featureId) ?? featureConfig[0],
    [featureId],
  )

  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (!input.trim()) {
      return
    }

    setLoading(true)
    setOutput('')

    try {
      const result = await runAssistantAction(feature.id, input)
      setOutput(result.output)
    } catch (error) {
      console.error('[AI API] Request failed', error)
      setOutput(error.message || 'Impossible de générer une réponse pour le moment.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6">
          <Link
            to="/"
            className="inline-flex rounded-lg border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-medium text-slate-300 transition-all duration-200 hover:border-white/20 hover:bg-white/[0.07] hover:text-white"
          >
            Retour à l'accueil
          </Link>
        </div>

        <section className="rounded-[32px] border border-white/10 bg-white/[0.04] p-8 shadow-2xl shadow-slate-950/30 backdrop-blur-xl">
          <div className="max-w-4xl">
            <p className="text-sm font-medium tracking-[0.18em] text-sky-200">
              {feature.category}
            </p>
            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-white">
              {feature.title}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-slate-300">
              {feature.longDescription}
            </p>
          </div>
        </section>

        <section className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(360px,0.92fr)]">
          <PromptForm
            activeFeature={feature}
            input={input}
            setInput={setInput}
            onSubmit={handleSubmit}
            loading={loading}
          />
          <ResultPanel output={output} loading={loading} />
        </section>
      </div>
    </main>
  )
}

export default FeaturePageLayout
