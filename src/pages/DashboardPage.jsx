import { useState } from 'react'
import FeatureSidebar from '../components/FeatureSidebar'
import PromptForm from '../components/PromptForm'
import ResultPanel from '../components/ResultPanel'
import WorkspaceHeader from '../components/WorkspaceHeader'
import { featureConfig } from '../services/featureConfig'
import { runAssistantAction } from '../services/api'

function DashboardPage() {
  const [activeFeatureId, setActiveFeatureId] = useState(featureConfig[0].id)
  const [userInput, setUserInput] = useState('')
  const [generatedOutput, setGeneratedOutput] = useState('')
  const [loading, setLoading] = useState(false)

  const activeFeature =
    featureConfig.find((feature) => feature.id === activeFeatureId) ??
    featureConfig[0]

  const handleFeatureChange = (featureId) => {
    setActiveFeatureId(featureId)
    setUserInput('')
    setGeneratedOutput('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (!userInput.trim()) {
      return
    }

    setLoading(true)
    setGeneratedOutput('')

    try {
      // Route the request through the API service so each tool hits the proper endpoint.
      const result = await runAssistantAction(activeFeatureId, userInput)
      setGeneratedOutput(result.output)
    } catch (error) {
      console.error('[AI API] Request failed', error)
      setGeneratedOutput('Impossible de générer une réponse pour le moment.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-6xl gap-8 xl:grid-cols-[360px_minmax(0,1fr)]">
        <FeatureSidebar
          features={featureConfig}
          activeFeatureId={activeFeatureId}
          onSelectFeature={handleFeatureChange}
        />

        <section className="space-y-8">
          <WorkspaceHeader activeFeature={activeFeature} />

          <div className="grid gap-8 2xl:grid-cols-[minmax(0,1.05fr)_minmax(420px,0.95fr)]">
            <PromptForm
              activeFeature={activeFeature}
              input={userInput}
              setInput={setUserInput}
              onSubmit={handleSubmit}
              loading={loading}
              isDarkMode={true}
            />
            <ResultPanel
              output={generatedOutput}
              loading={loading}
              isDarkMode={true}
            />
          </div>
        </section>
      </div>
    </main>
  )
}

export default DashboardPage
