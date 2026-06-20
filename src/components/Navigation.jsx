import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const navigationItems = [
  { to: '/', label: 'Accueil', end: true },
  { to: '/email-generator', label: 'E-mails' },
  { to: '/client-reply', label: 'Réponses clients' },
  { to: '/summarizer', label: 'Résumés' },
  { to: '/tasks', label: 'Tâches' },
]

const userMenuItems = [
  { to: '/profile', label: 'Mon profil' },
  { to: '/history', label: 'Historique' },
  { to: '/profile', label: 'Paramètres' },
  { to: '/upgrade', label: 'Upgrade Plan' },
]

function Navigation() {
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false)
  const { isAuthenticated, logout, user } = useAuth()
  const navigate = useNavigate()

  const navLinkClass = ({ isActive }) =>
    `rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200 ${
      isActive
        ? 'bg-sky-400/15 text-white shadow-inner shadow-sky-300/10'
        : 'text-slate-300 hover:bg-white/5 hover:text-white'
    }`

  const closeMenu = () => setIsUserMenuOpen(false)

  const handleLogout = () => {
    logout()
    closeMenu()
    navigate('/login')
  }

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <NavLink
          to="/"
          className="shrink-0 text-lg font-semibold tracking-tight text-white"
          onClick={closeMenu}
        >
          Assistant IA
        </NavLink>

        <nav className="hidden items-center gap-1 lg:flex">
          {navigationItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={navLinkClass}
              onClick={closeMenu}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {isAuthenticated ? (
          <div className="relative">
            <button
              type="button"
              onClick={() => setIsUserMenuOpen((current) => !current)}
              className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-left transition-all duration-200 hover:border-sky-300/30 hover:bg-white/[0.07]"
              aria-expanded={isUserMenuOpen}
              aria-haspopup="menu"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-sky-400 text-sm font-semibold text-slate-950">
                {user?.avatar_initials || user?.name?.slice(0, 2).toUpperCase() || 'U'}
              </span>
              <span className="hidden sm:block">
                <span className="block text-sm font-medium text-white">
                  {user?.name}
                </span>
                <span className="block text-xs text-slate-400">
                  Plan {user?.plan || 'Free'}
                </span>
              </span>
              <span className="text-xs text-slate-400">v</span>
            </button>

            {isUserMenuOpen ? (
              <div
                className="absolute right-0 mt-3 w-64 overflow-hidden rounded-2xl border border-white/10 bg-slate-950/95 shadow-2xl shadow-slate-950/40 backdrop-blur-xl"
                role="menu"
              >
                <div className="border-b border-white/10 px-4 py-4">
                  <p className="text-sm font-medium text-white">{user?.name}</p>
                  <p className="mt-1 text-xs text-slate-400">{user?.email}</p>
                </div>

                <div className="p-2">
                  {userMenuItems.map((item) => (
                    <Link
                      key={`${item.to}-${item.label}`}
                      to={item.to}
                      onClick={closeMenu}
                      className="block rounded-xl px-3 py-2.5 text-sm font-medium text-slate-300 transition-all duration-200 hover:bg-white/[0.06] hover:text-white"
                      role="menuitem"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>

                <div className="border-t border-white/10 p-2">
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full rounded-xl px-3 py-2.5 text-left text-sm font-medium text-rose-200 transition-all duration-200 hover:bg-rose-400/10 hover:text-rose-100"
                  >
                    Déconnexion
                  </button>
                </div>
              </div>
            ) : null}
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <NavLink
              to="/login"
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition-all duration-200 hover:bg-white/5 hover:text-white"
            >
              Connexion
            </NavLink>
            <NavLink
              to="/register"
              className="rounded-lg bg-sky-400 px-4 py-2 text-sm font-semibold text-slate-950 transition-all duration-200 hover:bg-sky-300"
            >
              Créer un compte
            </NavLink>
          </div>
        )}
      </div>
    </header>
  )
}

export default Navigation
