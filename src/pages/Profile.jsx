import { useAuth } from '../context/AuthContext'

function Profile() {
  const { user } = useAuth()

  const profileDetails = [
    { label: 'Nom', value: user?.name || 'Utilisateur' },
    { label: 'Email', value: user?.email || '-' },
    { label: 'Plan actuel', value: user?.plan || 'Free' },
  ]

  return (
    <main className="bg-slate-950 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <section className="rounded-[28px] border border-white/10 bg-slate-900 p-8 shadow-2xl shadow-slate-950/30">
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-medium text-sky-200">Compte</p>
              <h1 className="mt-3 text-3xl font-semibold text-white">
                Mon profil
              </h1>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-300">
                Informations générales du compte utilisateur.
              </p>
            </div>

            <div className="flex h-24 w-24 items-center justify-center rounded-full border border-sky-300/20 bg-sky-400/15 text-2xl font-semibold text-sky-100">
              {user?.avatar_initials || user?.name?.slice(0, 2).toUpperCase() || 'U'}
            </div>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {profileDetails.map((detail) => (
              <div
                key={detail.label}
                className="rounded-2xl border border-white/10 bg-slate-950 p-5"
              >
                <p className="text-sm text-slate-400">{detail.label}</p>
                <p className="mt-2 text-lg font-medium text-white">
                  {detail.value}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}

export default Profile
