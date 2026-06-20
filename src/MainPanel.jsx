import { useState } from 'react'
import PromptForm from './components/PromptForm'
import ResultPanel from './components/ResultPanel'

export default function MainPanel({
  activeFeature,
  activeFeatureData,
  isDarkMode,
}) {
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async () => {
    if (!input.trim()) {
      return
    }

    setLoading(true)
    setOutput('')

    try {
      const url = 'http://127.0.0.1:5000/generate-email'

      console.log('[AI API] Sending request', {
        url,
        method: 'POST',
        featureId: 'generate-email',
      })

      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text: input }),
      })

      const data = await response.json().catch(() => ({}))

      console.log('[AI API] Received response', {
        url,
        status: response.status,
        ok: response.ok,
        data,
      })

      if (!response.ok) {
        console.error('[AI API] Backend error:', data.error || response.status)
        throw new Error('Impossible de generer une reponse pour le moment.')
      }

      setOutput(data.output ?? data.result ?? data.text ?? '')
    } catch (error) {
      console.error('[AI API] Request failed', error)
      setOutput(
        error instanceof Error
          ? error.message
          : 'Something went wrong while generating the result.',
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex-1">
      <div
        className={`backdrop-blur-md ${
          isDarkMode ? 'bg-gray-800/80' : 'bg-white/80'
        } rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 p-6 transition-all duration-300`}
      >
        <div className="mb-6">
          <div className="flex items-center space-x-4 mb-4">
            <div
              className={`p-3 rounded-xl bg-gradient-to-r ${activeFeatureData.color} text-white shadow-lg`}
            >
              {activeFeatureData.icon}
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                {activeFeature}
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                {activeFeatureData.description}
              </p>
            </div>
          </div>
          <div
            className={`h-1 bg-gradient-to-r ${activeFeatureData.color} rounded-full`}
          />
        </div>

        <div className="grid gap-6 xl:grid-cols-2">
          <PromptForm
            input={input}
            setInput={setInput}
            onSubmit={handleSubmit}
            loading={loading}
            activeFeature={activeFeature}
            isDarkMode={isDarkMode}
          />
          <ResultPanel
            output={output}
            loading={loading}
            isDarkMode={isDarkMode}
          />
        </div>
      </div>
    </div>
  )
}
