const plans = [
  {
    name: 'Free',
    price: '0 €',
    description: 'Pour découvrir les assistants essentiels.',
    features: ['Accès aux outils de base', 'Historique limité', 'Support standard'],
    highlighted: false,
  },
  {
    name: 'Pro',
    price: '19 €',
    description: "Pour les professionnels qui utilisent l'IA au quotidien.",
    features: ['Générations étendues', 'Historique complet', 'Priorité de traitement'],
    highlighted: true,
  },
  {
    name: 'Enterprise',
    price: 'Sur devis',
    description: 'Pour les équipes avec des besoins avancés.',
    features: ['Usage en équipe', 'Accompagnement dédié', 'Options de sécurité'],
    highlighted: false,
  },
]

function Upgrade() {
  return (
    <main className="bg-slate-950 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <section className="mb-8 rounded-[28px] border border-white/10 bg-slate-900 p-8 shadow-2xl shadow-slate-950/30">
          <p className="text-sm font-medium text-sky-200">Abonnement</p>
          <h1 className="mt-3 text-3xl font-semibold text-white">
            Upgrade Plan
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-300">
            Choisissez une formule adaptée à votre volume de travail.
          </p>
        </section>

        <section className="grid gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={`rounded-[28px] border p-6 transition-all duration-200 ${
                plan.highlighted
                  ? 'border-sky-300/35 bg-sky-400/10 shadow-xl shadow-sky-950/20'
                  : 'border-white/10 bg-slate-900 hover:border-white/20'
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-semibold text-white">
                    {plan.name}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-slate-300">
                    {plan.description}
                  </p>
                </div>
                {plan.highlighted ? (
                  <span className="rounded-full border border-sky-300/25 bg-sky-300/10 px-3 py-1 text-xs font-medium text-sky-100">
                    Actuel
                  </span>
                ) : null}
              </div>

              <div className="mt-8">
                <p className="text-4xl font-semibold text-white">
                  {plan.price}
                </p>
                {plan.price !== 'Sur devis' ? (
                  <p className="mt-1 text-sm text-slate-400">par mois</p>
                ) : null}
              </div>

              <ul className="mt-8 space-y-3">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="border-t border-white/10 pt-3 text-sm leading-relaxed text-slate-300"
                  >
                    {feature}
                  </li>
                ))}
              </ul>

              <button
                type="button"
                className={`mt-8 w-full rounded-xl px-5 py-3 text-sm font-semibold transition-all duration-200 ${
                  plan.highlighted
                    ? 'bg-sky-400 text-slate-950 hover:bg-sky-300'
                    : 'border border-white/10 bg-white/[0.04] text-white hover:border-white/20 hover:bg-white/[0.08]'
                }`}
              >
                {plan.highlighted ? 'Plan actuel' : 'Choisir ce plan'}
              </button>
            </article>
          ))}
        </section>
      </div>
    </main>
  )
}

export default Upgrade
