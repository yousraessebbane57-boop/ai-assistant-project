const activities = [
  {
    type: 'E-mail',
    title: 'Proposition commerciale',
    description: 'E-mail professionnel généré pour un nouveau prospect.',
    date: "Aujourd'hui",
  },
  {
    type: 'Résumé',
    title: 'Compte rendu de réunion',
    description: 'Synthèse courte avec les décisions et les prochaines actions.',
    date: 'Hier',
  },
  {
    type: 'Réponse client',
    title: 'Demande de suivi',
    description: 'Réponse polie et claire à une question de support.',
    date: 'Cette semaine',
  },
  {
    type: 'E-mail',
    title: 'Relance après rendez-vous',
    description: 'Message structuré pour confirmer les étapes suivantes.',
    date: 'Cette semaine',
  },
]

function History() {
  return (
    <main className="bg-slate-950 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <section className="rounded-[28px] border border-white/10 bg-slate-900 p-8 shadow-2xl shadow-slate-950/30">
          <div className="mb-8">
            <p className="text-sm font-medium text-sky-200">Activité</p>
            <h1 className="mt-3 text-3xl font-semibold text-white">
              Historique
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-300">
              Dernières générations créées avec la plateforme.
            </p>
          </div>

          <div className="space-y-4">
            {activities.map((activity) => (
              <article
                key={`${activity.type}-${activity.title}`}
                className="rounded-2xl border border-white/10 bg-slate-950 p-5 transition-all duration-200 hover:border-sky-300/25 hover:bg-slate-950/80"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="rounded-full border border-sky-300/20 bg-sky-400/10 px-3 py-1 text-xs font-medium text-sky-200">
                        {activity.type}
                      </span>
                      <h2 className="text-lg font-medium text-white">
                        {activity.title}
                      </h2>
                    </div>
                    <p className="mt-3 text-base leading-relaxed text-slate-300">
                      {activity.description}
                    </p>
                  </div>
                  <p className="shrink-0 text-sm text-slate-400">
                    {activity.date}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}

export default History
