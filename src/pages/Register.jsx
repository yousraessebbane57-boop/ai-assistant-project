import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { registerUser } from '../services/authApi'

const initialFormData = {
  username: '',
  email: '',
  password: '',
  confirmPassword: '',
}

function Register() {
  const [formData, setFormData] = useState(initialFormData)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')

    if (formData.password !== formData.confirmPassword) {
      setError('Les mots de passe ne correspondent pas.')
      return
    }

    setLoading(true)

    try {
      const data = await registerUser(formData)
      login(data.user)
      navigate('/profile')
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="bg-slate-950 px-4 py-12 sm:px-6 lg:px-8">
      <section className="mx-auto max-w-md rounded-[28px] border border-white/10 bg-slate-900 p-8 shadow-2xl shadow-slate-950/30">
        <p className="text-sm font-medium text-sky-200">Inscription</p>
        <h1 className="mt-3 text-3xl font-semibold text-white">
          Créer un compte
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-300">
          Créez votre espace pour utiliser la plateforme et protéger votre
          profil.
        </p>

        <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-200">
              Nom d'utilisateur
            </span>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-base text-white outline-none transition focus:border-sky-300/50"
              required
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-200">
              E-mail
            </span>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-base text-white outline-none transition focus:border-sky-300/50"
              required
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-200">
              Mot de passe
            </span>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-base text-white outline-none transition focus:border-sky-300/50"
              required
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-200">
              Confirmer le mot de passe
            </span>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-base text-white outline-none transition focus:border-sky-300/50"
              required
            />
          </label>

          {error ? (
            <p className="rounded-xl border border-rose-300/20 bg-rose-400/10 px-4 py-3 text-sm text-rose-100">
              {error}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-sky-400 px-6 py-3 text-base font-semibold text-slate-950 transition-all duration-200 hover:bg-sky-300 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? 'Création...' : 'Créer un compte'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-400">
          Déjà un compte ?{' '}
          <Link
            to="/login"
            className="font-medium text-sky-200 transition hover:text-sky-100"
          >
            Se connecter
          </Link>
        </p>
      </section>
    </main>
  )
}

export default Register
