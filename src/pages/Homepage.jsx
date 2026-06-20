import { Link } from 'react-router-dom'
import landingBackground from '../assets/landing-ai-background-v4.png'
import { featureConfig } from '../services/featureConfig'

const benefits = [
  {
    title: 'Gain de temps',
    description:
      'Réduisez les tâches répétitives et accélérez la production de contenu.',
  },
  {
    title: 'Résultats professionnels',
    description:
      'Obtenez des réponses claires, structurées et adaptées à un usage métier.',
  },
  {
    title: 'Interface simple et intuitive',
    description:
      "Travaillez dans un espace lisible, fluide et pensé pour aller à l'essentiel.",
  },
]

function Homepage() {
  return (
    <main className="bg-slate-950 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <section className="relative overflow-hidden rounded-[32px] border border-white/10 bg-slate-800/40 shadow-2xl shadow-slate-950/30 backdrop-blur-md">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
            style={{
              backgroundImage: `url(${landingBackground})`,
            }}
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.18),transparent_28%),linear-gradient(180deg,rgba(15,23,42,0.24)_0%,rgba(15,23,42,0.58)_58%,rgba(15,23,42,0.74)_100%)]" />

          <div className="relative mx-auto max-w-5xl px-6 py-16 text-center sm:px-10 lg:px-12 lg:py-20">
            <p className="text-sm font-medium tracking-[0.16em] text-sky-200">
              AI Assistant Platform
            </p>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Automatisez vos tâches avec un assistant intelligent
            </h1>
            <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-slate-200">
              Centralisez vos usages IA dans une plateforme conçue pour
              rédiger, répondre, résumer, organiser et corriger avec rapidité
              et clarté.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                to="/email-generator"
                className="inline-flex rounded-xl bg-sky-400 px-6 py-3 text-base font-semibold text-slate-950 transition-all duration-200 hover:bg-sky-300 hover:shadow-lg hover:shadow-sky-500/20"
              >
                Commencer
              </Link>
              <a
                href="#fonctionnalites"
                className="inline-flex rounded-xl border border-white/10 bg-white/[0.06] px-6 py-3 text-base font-semibold text-white transition-all duration-200 hover:border-white/20 hover:bg-white/[0.10]"
              >
                Découvrir les fonctionnalités
              </a>
            </div>
          </div>
        </section>

        <section id="fonctionnalites" className="mt-20">
          <div className="mb-8">
            <h2 className="text-3xl font-semibold tracking-tight text-white">
              Fonctionnalités
            </h2>
            <p className="mt-3 text-lg leading-relaxed text-slate-300">
              Des assistants spécialisés pour fluidifier les tâches du
              quotidien.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {featureConfig.map((feature) => (
              <Link
                key={feature.id}
                to={feature.path}
                className="group rounded-[24px] border border-white/10 bg-slate-900 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-300/30 hover:bg-slate-900/90"
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-xl font-medium text-white transition-colors duration-200 group-hover:text-sky-200">
                    {feature.title}
                  </h3>
                  {feature.isOptional ? (
                    <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-200">
                      Optionnel
                    </span>
                  ) : null}
                </div>
                <p className="mt-4 text-base leading-relaxed text-slate-300">
                  {feature.description}
                </p>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-16 rounded-[28px] border border-white/10 bg-slate-900 p-8">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-semibold tracking-tight text-white">
              Pourquoi choisir la plateforme
            </h2>
            <p className="mt-3 text-lg leading-relaxed text-slate-300">
              Une approche simple, fiable et orientée productivité.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {benefits.map((benefit) => (
              <div
                key={benefit.title}
                className="rounded-[22px] border border-white/10 bg-slate-950 p-6"
              >
                <h3 className="text-xl font-medium text-white">
                  {benefit.title}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-slate-300">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16 rounded-[28px] border border-white/10 bg-slate-900 px-6 py-14 text-center sm:px-10">
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Commencez à automatiser vos tâches dès aujourd&apos;hui
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-slate-300">
            Accédez à une interface conçue pour produire plus vite, avec un
            niveau de qualité constant.
          </p>
          <div className="mt-8">
            <Link
              to="/email-generator"
              className="inline-flex rounded-xl bg-sky-400 px-6 py-3 text-base font-semibold text-slate-950 transition-all duration-200 hover:bg-sky-300 hover:shadow-lg hover:shadow-sky-500/20"
            >
              Accéder à la plateforme
            </Link>
          </div>
        </section>
      </div>
    </main>
  )
}

export default Homepage
