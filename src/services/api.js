const API_BASE_URL = 'http://127.0.0.1:5000'

const endpointByFeature = {
  'generate-email': '/generate-email',
  'generate-reply': '/client-reply',
  summarize: '/summarize',
  'organize-tasks': '/organize-tasks',
}

export async function runAssistantAction(featureId, input) {
  const endpoint = endpointByFeature[featureId]

  if (!endpoint) {
    throw new Error('Fonctionnalite inconnue.')
  }

  let response

  try {
    console.log('[AI API] Sending request', {
      url: `${API_BASE_URL}${endpoint}`,
      method: 'POST',
      featureId,
    })

    response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ text: input }),
    })
  } catch (error) {
    console.error('[AI API] Network error', error)
    throw new Error(
      'Impossible de joindre le backend IA. Demarrez Flask sur http://127.0.0.1:5000.',
    )
  }

  const data = await response.json().catch(() => ({}))

  console.log('[AI API] Received response', {
    url: `${API_BASE_URL}${endpoint}`,
    status: response.status,
    ok: response.ok,
    data,
  })

  if (!response.ok) {
    console.error('[AI API] Backend error:', data.error || response.status)
    throw new Error('Impossible de generer une reponse pour le moment.')
  }

  const output = data.generated_output ?? data.output ?? ''

  if (!output) {
    throw new Error("Le backend n'a pas renvoye de contenu genere.")
  }

  return {
    output,
    history: data.history,
    source: 'api',
  }
}
