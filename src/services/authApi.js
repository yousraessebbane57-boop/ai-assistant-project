const API_BASE_URL = 'http://127.0.0.1:5000'

async function requestAuth(path, payload) {
  let response

  try {
    console.log('[Auth API] Sending request', {
      url: `${API_BASE_URL}${path}`,
      method: 'POST',
    })

    response = await fetch(`${API_BASE_URL}${path}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    })
  } catch (error) {
    console.error('[Auth API] Network error', error)
    throw new Error(
      'Le serveur backend est indisponible. Demarrez Flask sur http://127.0.0.1:5000.',
    )
  }

  const data = await response.json().catch(() => ({}))

  console.log('[Auth API] Received response', {
    url: `${API_BASE_URL}${path}`,
    status: response.status,
    ok: response.ok,
    data,
  })

  if (!response.ok) {
    throw new Error(data.error || 'Une erreur est survenue.')
  }

  return data
}

export function registerUser(payload) {
  return requestAuth('/register', payload)
}

export function loginUser(payload) {
  return requestAuth('/login', payload)
}
